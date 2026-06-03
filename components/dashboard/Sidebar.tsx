"use client";

import {
  BarChart3,
  BookOpenCheck,
  CalendarClock,
  ChevronLeft,
  Compass,
  LayoutDashboard,
  Settings2
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Courses", icon: BookOpenCheck },
  { label: "Insights", icon: BarChart3 },
  { label: "Schedule", icon: CalendarClock },
  { label: "Settings", icon: Settings2 }
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 border-r border-white/[0.08] bg-[#08090b]/78 p-4 backdrop-blur-xl md:flex md:w-20 ${
          collapsed ? "lg:w-20" : "lg:w-72"
        }`}
        aria-label="Learning dashboard navigation"
      >
        <div className="flex h-full w-full flex-col">
          <header className="flex h-16 items-center justify-between gap-2">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-teal-200/15 bg-teal-200/10 text-teal-100">
                <Compass aria-hidden="true" size={22} />
              </div>
              <span
                className={`hidden whitespace-nowrap text-lg font-semibold text-white lg:inline ${
                  collapsed ? "lg:hidden" : ""
                }`}
              >
                Andaz Learn
              </span>
            </div>
            <button
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.04] text-slate-300 hover:text-white lg:inline-flex"
              onClick={() => setCollapsed((value) => !value)}
              type="button"
            >
              <motion.span
                aria-hidden="true"
                animate={{ rotate: collapsed ? 180 : 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
              >
                <ChevronLeft size={18} />
              </motion.span>
            </button>
          </header>

          <nav className="mt-8 flex flex-1 flex-col gap-2" aria-label="Primary">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.label;

              return (
                <button
                  className="relative flex h-12 items-center gap-3 rounded-2xl px-3 text-left text-sm font-medium text-slate-400 hover:text-white"
                  key={item.label}
                  onClick={() => setActiveItem(item.label)}
                  type="button"
                >
                  {isActive ? (
                    <motion.span
                      className="absolute inset-0 rounded-2xl border border-teal-200/16 bg-white/[0.07]"
                      layoutId="sidebar-active-item"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                      }}
                    />
                  ) : null}
                  <Icon
                    aria-hidden="true"
                    className={`relative z-10 shrink-0 ${isActive ? "text-teal-100" : ""}`}
                    size={20}
                  />
                  <span
                    className={`relative z-10 hidden truncate lg:inline ${
                      collapsed ? "lg:hidden" : ""
                    } ${isActive ? "text-white" : ""}`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      <nav
        className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-[1.5rem] border border-white/[0.1] bg-[#090a0d]/92 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl md:hidden"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.label;

          return (
            <button
              aria-label={item.label}
              className="relative flex h-12 items-center justify-center rounded-2xl text-slate-400"
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              type="button"
            >
              {isActive ? (
                <motion.span
                  className="absolute inset-0 rounded-2xl border border-teal-200/16 bg-white/[0.075]"
                  layoutId="mobile-active-item"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                />
              ) : null}
              <Icon
                aria-hidden="true"
                className={`relative z-10 ${isActive ? "text-teal-100" : ""}`}
                size={20}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
