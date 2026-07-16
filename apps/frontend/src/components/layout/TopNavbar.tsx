import { useState } from "react";
import { Search, Bell, User, LogOut, Settings, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TopNavbar() {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-neutral-200 bg-white/80 px-6 backdrop-blur-md">
      {/* Left: Search Bar */}
      <div className="flex w-full max-w-md items-center">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            placeholder="Search careers, colleges, exams..."
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-4 text-sm text-neutral-900 placeholder-neutral-400 focus:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-100 transition-all duration-300"
          />
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-all duration-300">
          <Bell size={20} />
          <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* User Avatar & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-3 py-2 hover:border-neutral-300 hover:bg-neutral-50 transition-all duration-300"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100">
              <User size={18} className="text-neutral-600" />
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-neutral-900">John Doe</p>
              <p className="text-xs text-neutral-500">Premium User</p>
            </div>
            <ChevronDown
              size={16}
              className={`text-neutral-400 transition-transform duration-300 ${isUserMenuOpen ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {isUserMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl"
              >
                <div className="p-2">
                  <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-neutral-700 hover:bg-neutral-100 transition-all duration-200">
                    <User size={18} />
                    Profile
                  </button>
                  <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-neutral-700 hover:bg-neutral-100 transition-all duration-200">
                    <Settings size={18} />
                    Settings
                  </button>
                  <div className="my-2 h-px bg-neutral-200" />
                  <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition-all duration-200">
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
