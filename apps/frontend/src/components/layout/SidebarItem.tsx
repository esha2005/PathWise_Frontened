import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import clsx from "clsx";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  collapsed?: boolean;
}

export default function SidebarItem({ icon, label, href, collapsed }: SidebarItemProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

  return (
    <Link href={href}>
      <motion.div
        className={clsx(
          "flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200",
          isActive
            ? "bg-blue-50 text-blue-600 font-medium"
            : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
        )}
        whileHover={{ x: 4 }}
      >
        <div className="flex-shrink-0">{icon}</div>
        {!collapsed && <span className="text-sm">{label}</span>}
      </motion.div>
    </Link>
  );
}
