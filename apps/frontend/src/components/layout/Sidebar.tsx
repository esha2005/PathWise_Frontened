import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { AnimatePresence, motion } from "framer-motion";
import {
    Bookmark,
    Bot,
    ChevronLeft,
    ChevronRight,
    Compass,
    Home,
    LogOut,
    Map,
    Menu,
    Settings,
    TrendingUp,
    User,
    X
} from "lucide-react";
import { useState } from "react";
import SidebarItem from "./SidebarItem";

interface SidebarProps {
  isMobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
  onCollapsedChange?: (collapsed: boolean) => void;
}

export default function Sidebar({
  isMobileOpen,
  onToggleMobile,
  onCloseMobile,
  onCollapsedChange,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { icon: <Home size={20} />, label: "Dashboard", href: "/dashboard" },
    { icon: <Compass size={20} />, label: "Assessment", href: "/dashboard/assessment" },
    { icon: <Map size={20} />, label: "Results", href: "/dashboard/results" },
    { icon: <Compass size={20} />, label: "Career Explorer", href: "/dashboard/explorer" },
    { icon: <TrendingUp size={20} />, label: "Career Roadmap", href: "/dashboard/roadmap" },
    { icon: <TrendingUp size={20} />, label: "Progress", href: "/dashboard/progress" },
    { icon: <Bookmark size={20} />, label: "Bookmarks", href: "/dashboard/bookmarks" },
    { icon: <Bot size={20} />, label: "AI Mentor", href: "/dashboard/ai-mentor" },
    { icon: <User size={20} />, label: "Profile", href: "/dashboard/profile" },
    { icon: <Settings size={20} />, label: "Settings", href: "/dashboard/settings" },
  ];

  const handleToggleCollapsed = () => {
    const nextValue = !collapsed;
    setCollapsed(nextValue);
    onCollapsedChange?.(nextValue);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Logo />
          <button
            onClick={handleToggleCollapsed}
            className="hidden rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 md:block"
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <SidebarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              href={item.href}
              collapsed={collapsed}
            />
          ))}
        </nav>
      </div>

      <div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-neutral-600 hover:text-red-600 hover:bg-red-50"
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button (only visible on mobile) */}
      <button
        onClick={onToggleMobile}
        className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-lg md:hidden"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseMobile}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar - Desktop (fixed) */}
      <motion.aside
        initial={false}
        animate={{
          width: collapsed ? 80 : 280,
        }}
        className="fixed left-0 top-0 hidden h-full border-r border-neutral-200 bg-white shadow-sm md:block"
      >
        <SidebarContent />
      </motion.aside>

      {/* Sidebar - Mobile (drawer) */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 z-50 h-full w-72 border-r border-neutral-200 bg-white shadow-xl md:hidden"
          >
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
