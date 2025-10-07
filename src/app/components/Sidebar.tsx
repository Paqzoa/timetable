"use client";
import { useState } from "react";

type SidebarProps = {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  onSelect: (cls: string, stream: string, day: string) => void;
};

export default function Sidebar({ isOpen, setIsOpen, onSelect }: SidebarProps) {
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStream, setSelectedStream] = useState("");
  const [selectedDay, setSelectedDay] = useState("");

  const classes: Record<string, string[]> = {
    "Form 1": ["1A", "1B"],
    "Form 2": ["2A", "2B"],
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const handleSelect = () => {
    if (selectedClass && selectedStream && selectedDay) {
      onSelect(selectedClass, selectedStream, selectedDay);
      setIsOpen(false);
    }
  };

  return (
    <div
      className={`bg-white w-64 border-r p-4 space-y-4 transition-transform duration-300 z-40 
        fixed md:relative md:translate-x-0 h-full
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
    >
      <h2 className="text-lg font-semibold text-blue-700">Select Class</h2>

      {/* Select Class */}
      <select
        className="w-full border p-2 rounded"
        value={selectedClass}
        onChange={(e) => {
          setSelectedClass(e.target.value);
          setSelectedStream("");
        }}
      >
        <option value="">Select Class</option>
        {Object.keys(classes).map((cls) => (
          <option key={cls} value={cls}>
            {cls}
          </option>
        ))}
      </select>

      {/* Select Stream */}
      {selectedClass && (
        <select
          className="w-full border p-2 rounded"
          value={selectedStream}
          onChange={(e) => setSelectedStream(e.target.value)}
        >
          <option value="">Select Stream</option>
          {classes[selectedClass].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      )}

      {/* Select Day */}
      {selectedStream && (
        <select
          className="w-full border p-2 rounded"
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
        >
          <option value="">Select Day</option>
          {days.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      )}

      <button
        onClick={handleSelect}
        className="w-full bg-blue-600 text-white py-2 rounded mt-3"
      >
        View Timetable
      </button>
    </div>
  );
}
