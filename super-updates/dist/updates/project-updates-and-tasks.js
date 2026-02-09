/**
 * Projects and Tasks View Config Update
 *
 * Updates:
 * 1. Projects view config - adds new sort options (status, progress, dueDate)
 * 2. Tasks view config - creates the new All Tasks list view
 */
// Projects view config with updated sort options
const projectsViewConfig = {
    key: "projects",
    title: "Projects",
    icon: "FolderKanban",
    entityLabel: {
        singular: "Project",
        plural: "Projects"
    },
    list: {
        columns: [
            {
                id: "name",
                label: "Project",
                type: "avatar-name",
                width: "35%",
                config: {
                    avatarField: "name",
                    avatarColor: "violet",
                    nameField: "name",
                    subtitleField: "description",
                    showAvatar: false
                }
            },
            {
                id: "status",
                label: "Status",
                type: "status-badge",
                field: "status",
                config: {
                    variants: {
                        active: { color: "emerald", icon: "Activity", label: "Active" },
                        on_hold: { color: "amber", icon: "Clock", label: "On Hold" },
                        completed: { color: "blue", icon: "CheckCircle2", label: "Completed" },
                        cancelled: { color: "red", icon: "X", label: "Cancelled" }
                    }
                }
            },
            {
                id: "progress",
                label: "Progress",
                type: "text",
                field: "progress"
            },
            {
                id: "dueDate",
                label: "Due Date",
                type: "date",
                field: "dueDate"
            }
        ],
        actions: {
            item: [
                { label: "View Board", action: "navigate" },
                { label: "Edit Details", action: "edit" },
                { label: "Archive", action: "archive", separator: true },
                { label: "Delete", action: "delete", variant: "destructive" }
            ]
        },
        filters: [
            {
                id: "status",
                field: "status",
                label: "Filter by Status",
                options: [
                    { value: "all", label: "All" },
                    { value: "active", label: "Active" },
                    { value: "on_hold", label: "On Hold" },
                    { value: "completed", label: "Completed" }
                ]
            }
        ],
        sort: {
            options: [
                { value: "updated", label: "Recent" },
                { value: "name", label: "Name" },
                { value: "status", label: "Status" },
                { value: "progress", label: "Progress" },
                { value: "dueDate", label: "Due Date" }
            ],
            default: "updated"
        },
        stats: [
            { field: "count", label: "projects", icon: "FolderKanban" },
            { field: "active", label: "active", icon: "Activity", color: "emerald" }
        ]
    }
};
// Tasks list view config (new)
const tasksViewConfig = {
    key: "tasks",
    title: "All Tasks",
    icon: "CheckCircle2",
    entityLabel: {
        singular: "Task",
        plural: "Tasks"
    },
    list: {
        columns: [
            {
                id: "name",
                label: "Task",
                type: "avatar-name",
                width: "30%",
                config: {
                    avatarField: "name",
                    avatarColor: "blue",
                    nameField: "name",
                    subtitleField: "description",
                    showAvatar: false
                }
            },
            {
                id: "projectName",
                label: "Project",
                type: "link",
                field: "projectName",
                config: {
                    idField: "projectId",
                    href: "/projects/{id}"
                }
            },
            {
                id: "status",
                label: "Status",
                type: "status-badge",
                field: "status",
                config: {
                    variants: {
                        backlog: { color: "slate", icon: "Circle", label: "Backlog" },
                        in_progress: { color: "blue", icon: "PlayCircle", label: "In Progress" },
                        review: { color: "violet", icon: "Eye", label: "Review" },
                        done: { color: "emerald", icon: "CheckCircle2", label: "Done" }
                    }
                }
            },
            {
                id: "priority",
                label: "Priority",
                type: "status-badge",
                field: "priority",
                config: {
                    variants: {
                        urgent: { color: "red", icon: "AlertCircle", label: "Urgent" },
                        high: { color: "amber", icon: "Flag", label: "High" },
                        medium: { color: "blue", icon: "Circle", label: "Medium" },
                        low: { color: "slate", icon: "ArrowDownLeft", label: "Low" }
                    }
                }
            },
            {
                id: "assigneeName",
                label: "Assignee",
                type: "text",
                field: "assigneeName"
            },
            {
                id: "dueDate",
                label: "Due Date",
                type: "date",
                field: "dueDate"
            }
        ],
        actions: {
            item: [
                { label: "View Task", action: "navigate" },
                { label: "Edit", action: "edit" },
                { label: "Delete", action: "delete", variant: "destructive", separator: true }
            ]
        },
        filters: [
            {
                id: "status",
                field: "status",
                label: "Filter by Status",
                options: [
                    { value: "all", label: "All Statuses" },
                    { value: "backlog", label: "Backlog" },
                    { value: "in_progress", label: "In Progress" },
                    { value: "review", label: "Review" },
                    { value: "done", label: "Done" }
                ]
            }
        ],
        sort: {
            options: [
                { value: "updated", label: "Recent" },
                { value: "name", label: "Name" },
                { value: "status", label: "Status" },
                { value: "priority", label: "Priority" },
                { value: "dueDate", label: "Due Date" }
            ],
            default: "updated"
        },
        stats: [
            { field: "count", label: "tasks", icon: "CheckCircle2" },
            { field: "done", label: "done", icon: "CheckCircle2", color: "emerald" }
        ]
    }
};
export const projectUpdatesAndTasksUpdate = {
    id: 'project-updates-and-tasks',
    name: 'Projects & Tasks View Updates',
    description: 'Updates the projects view config with new sort options (status, progress, due date) and adds the new All Tasks list view configuration.',
    version: '1.0.0',
    category: 'data',
    checkApplied: async (schemaName, db) => {
        // Check if projects view config has the new sort options
        const projectsConfig = await db.query(`SELECT data FROM ${schemaName}.entities 
       WHERE schema_key = 'view_config' AND name = 'projects'`);
        if (projectsConfig.length === 0) {
            // Projects view config doesn't exist - not applied
            return false;
        }
        try {
            const data = typeof projectsConfig[0].data === 'string'
                ? JSON.parse(projectsConfig[0].data)
                : projectsConfig[0].data;
            // Check if sort options include 'status' (new option)
            const sortOptions = data?.list?.sort?.options || [];
            const hasNewSortOptions = sortOptions.some((opt) => opt.value === 'status');
            if (!hasNewSortOptions) {
                return false;
            }
        }
        catch {
            return false;
        }
        // Check if tasks view config exists
        const tasksConfig = await db.query(`SELECT id FROM ${schemaName}.entities 
       WHERE schema_key = 'view_config' AND name = 'tasks'
       LIMIT 1`);
        return tasksConfig.length > 0;
    },
    apply: async (schemaName, db) => {
        // Update projects view config (replace)
        await db.execute(`UPDATE ${schemaName}.entities 
       SET data = $1, updated_at = NOW()
       WHERE schema_key = 'view_config' AND name = 'projects'`, [JSON.stringify(projectsViewConfig)]);
        // Insert tasks view config (if not exists)
        await db.execute(`INSERT INTO ${schemaName}.entities (schema_key, name, status, data, created_by)
       VALUES ('view_config', 'tasks', 'active', $1, '00000000-0000-0000-0000-000000000000')
       ON CONFLICT DO NOTHING`, [JSON.stringify(tasksViewConfig)]);
    },
};
//# sourceMappingURL=project-updates-and-tasks.js.map