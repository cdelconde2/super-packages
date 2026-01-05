// ============================================================================
// Icon Registry
// ============================================================================
// Provides a curated set of Lucide icons for use in website components.
import { Zap, Shield, Sparkles, Star, Heart, Check, ArrowRight, Globe, Lock, Rocket, Users, Clock, Award, Target, Mail, Phone, MapPin, Calendar, DollarSign, TrendingUp, BarChart, PieChart, Database, Cloud, Server, Code, Terminal, Cpu, Wifi, Smartphone, Monitor, Headphones, Camera, Video, Music, Image, FileText, Folder, Search, Settings, Bell, MessageSquare, MessageCircle, Send, Share, Download, Upload, Link, ExternalLink, Play, Pause, FastForward, Rewind, Volume2, VolumeX, Maximize, Minimize, RefreshCw, RotateCw, Repeat, Shuffle, Filter, Layers, Layout, Grid, List, Menu, MoreHorizontal, MoreVertical, Plus, Minus, X, ChevronRight, ChevronLeft, ChevronUp, ChevronDown, ChevronsRight, ChevronsLeft, ArrowUp, ArrowDown, ArrowLeft, Move, Maximize2, Minimize2, Copy, Clipboard, Edit, Trash, Save, Eye, EyeOff, Sun, Moon, Lightbulb, Flame, Droplet, Wind, Leaf, TreeDeciduous, Mountain, Compass, Map, Navigation, Home, Building, Building2, Store, Briefcase, GraduationCap, BookOpen, Library, Tag, Tags, Hash, AtSign, Percent, Gift, Package, ShoppingCart, ShoppingBag, CreditCard, Wallet, Receipt, Ticket, Trophy, Medal, Crown, Gem, Key, Unlock, Fingerprint, UserCheck, UserPlus, UserMinus, UserX, User, Users2, HeartHandshake, Handshake, ThumbsUp, ThumbsDown, Flag, Bookmark, AlertCircle, AlertTriangle, Info, HelpCircle, CheckCircle, XCircle, MinusCircle, PlusCircle, } from "lucide-react";
/**
 * Icon registry mapping icon names to Lucide components
 */
export const iconRegistry = {
    // Popular/Featured
    Zap,
    Shield,
    Sparkles,
    Star,
    Heart,
    Check,
    ArrowRight,
    Globe,
    Lock,
    Rocket,
    Users,
    Clock,
    Award,
    Target,
    // Communication
    Mail,
    Phone,
    MapPin,
    MessageSquare,
    MessageCircle,
    Send,
    Share,
    Bell,
    // Business
    Calendar,
    DollarSign,
    TrendingUp,
    BarChart,
    PieChart,
    Briefcase,
    Receipt,
    Ticket,
    CreditCard,
    Wallet,
    ShoppingCart,
    ShoppingBag,
    Package,
    Gift,
    // Tech
    Database,
    Cloud,
    Server,
    Code,
    Terminal,
    Cpu,
    Wifi,
    Smartphone,
    Monitor,
    Settings,
    // Media
    Headphones,
    Camera,
    Video,
    Music,
    Image,
    Play,
    Pause,
    FastForward,
    Rewind,
    Volume2,
    VolumeX,
    // Files
    FileText,
    Folder,
    Clipboard,
    Copy,
    Download,
    Upload,
    Save,
    // Navigation
    Search,
    Link,
    ExternalLink,
    Menu,
    Home,
    Compass,
    Map,
    Navigation,
    ChevronRight,
    ChevronLeft,
    ChevronUp,
    ChevronDown,
    ChevronsRight,
    ChevronsLeft,
    ArrowUp,
    ArrowDown,
    ArrowLeft,
    Move,
    // UI
    Maximize,
    Minimize,
    Maximize2,
    Minimize2,
    RefreshCw,
    RotateCw,
    Repeat,
    Shuffle,
    Filter,
    Layers,
    Layout,
    Grid,
    List,
    MoreHorizontal,
    MoreVertical,
    Plus,
    Minus,
    X,
    Edit,
    Trash,
    Eye,
    EyeOff,
    // Theme
    Sun,
    Moon,
    Lightbulb,
    // Nature
    Flame,
    Droplet,
    Wind,
    Leaf,
    Tree: TreeDeciduous,
    Mountain,
    // Buildings
    Building,
    Building2,
    Store,
    // Education
    GraduationCap,
    BookOpen,
    Library,
    Bookmark,
    // Organization
    Tag,
    Tags,
    Hash,
    AtSign,
    Percent,
    // Achievement
    Trophy,
    Medal,
    Crown,
    Gem,
    // Security
    Key,
    Unlock,
    Fingerprint,
    // Users
    User,
    Users2,
    UserCheck,
    UserPlus,
    UserMinus,
    UserX,
    // Social
    HeartHandshake,
    Handshake,
    ThumbsUp,
    ThumbsDown,
    Flag,
    // Status
    AlertCircle,
    AlertTriangle,
    Info,
    HelpCircle,
    CheckCircle,
    XCircle,
    MinusCircle,
    PlusCircle,
};
/**
 * Get an icon component by name
 */
export function getIcon(name) {
    return iconRegistry[name] || null;
}
/**
 * Get all available icon names
 */
export function getIconNames() {
    return Object.keys(iconRegistry);
}
/**
 * Icon categories for organization in the UI
 */
export const iconCategories = [
    {
        id: "popular",
        label: "Popular",
        icons: [
            "Zap",
            "Shield",
            "Sparkles",
            "Star",
            "Heart",
            "Check",
            "Rocket",
            "Globe",
            "Target",
            "Award",
            "Users",
            "Clock",
        ],
    },
    {
        id: "communication",
        label: "Communication",
        icons: [
            "Mail",
            "Phone",
            "MessageSquare",
            "MessageCircle",
            "Send",
            "Share",
            "Bell",
        ],
    },
    {
        id: "business",
        label: "Business",
        icons: [
            "DollarSign",
            "TrendingUp",
            "BarChart",
            "Briefcase",
            "CreditCard",
            "ShoppingCart",
            "Package",
            "Gift",
        ],
    },
    {
        id: "tech",
        label: "Technology",
        icons: [
            "Code",
            "Terminal",
            "Database",
            "Cloud",
            "Server",
            "Cpu",
            "Smartphone",
            "Monitor",
        ],
    },
    {
        id: "media",
        label: "Media",
        icons: ["Camera", "Video", "Music", "Image", "Play", "Headphones"],
    },
    {
        id: "status",
        label: "Status",
        icons: [
            "CheckCircle",
            "AlertCircle",
            "AlertTriangle",
            "Info",
            "HelpCircle",
            "XCircle",
        ],
    },
];
/**
 * Default icon to use when specified icon is not found
 */
export const DEFAULT_ICON = Star;
//# sourceMappingURL=icons.js.map