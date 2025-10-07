"use client";
import { Menu } from "lucide-react";
type NavbarProps = {
  toggleSidebar: () => void;
};
export default function Navbar({ toggleSidebar }:NavbarProps) {
  return (
    <nav className="flex items-center justify-between bg-blue-600 text-white px-4 py-3 shadow-md">
      <div className="flex items-center space-x-3">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 bg-blue-700 rounded-lg"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl font-semibold">School Timetable</h1>
      </div>
      <div className="hidden md:block">
        <span className="text-sm font-medium">Welcome Teacher!</span>
      </div>
    </nav>
  );
}
