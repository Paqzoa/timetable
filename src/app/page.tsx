"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Users, CalendarDays, Clock } from "lucide-react"; // icons
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import { form1Timetable } from "./timetable/form1Timetable";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStream, setSelectedStream] = useState("");
  const [selectedDay, setSelectedDay] = useState("");

  const handleSelect = (cls: string, stream: string, day: string) => {
    setSelectedClass(cls);
    setSelectedStream(stream);
    setSelectedDay(day);
  };

  const timetable =
    selectedClass === "Form 1" && selectedStream && selectedDay
      ? (form1Timetable as Record<
          string,
          Record<string, { time: string; session: string; subject: string; teacher: string }[]>
        >)[selectedStream]?.[selectedDay]
      : null;

  return (
    <div className="flex flex-col h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 relative overflow-hidden">
        <Sidebar
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
          onSelect={handleSelect}
        />

        <main className="flex-1 p-4 md:p-6 overflow-y-auto bg-gradient-to-br from-blue-50 via-white to-blue-100">
          {selectedStream && selectedDay ? (
            timetable ? (
              <div>
                <h2 className="text-xl font-semibold mb-4 text-blue-700">
                  {selectedClass} {selectedStream} - {selectedDay}
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {timetable.map((lesson, i) => (
                    <div
                      key={i}
                      className={`rounded-lg border p-2 text-sm ${
                        lesson.session === "Break"
                          ? "bg-yellow-50 border-yellow-200"
                          : "bg-blue-50 border-blue-200"
                      }`}
                    >
                      <p className="font-semibold">{lesson.subject}</p>
                      <p className="text-xs">{lesson.time}</p>
                      <p className="text-xs italic">{lesson.session}</p>
                      {lesson.teacher !== "-" && (
                        <p className="text-xs text-gray-600">
                          Teacher: {lesson.teacher}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-600">
                No timetable available for {selectedStream} on {selectedDay}.
              </p>
            )
          ) : (
            <motion.div
              className="flex flex-col items-center justify-center h-full text-center space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              {/* Welcome Message */}
              <motion.h1
                className="text-3xl md:text-4xl font-bold text-blue-700"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Welcome to the Smart Timetable System
              </motion.h1>

              <motion.p
                className="text-gray-700 text-lg max-w-xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Plan your study sessions easily! Follow these simple steps to
                view your personalized timetable.
              </motion.p>

              {/* Animated Steps */}
              <motion.div
                className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10 max-w-4xl"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { staggerChildren: 0.2 },
                  },
                }}
              >
                {[
                  {
                    icon: <BookOpen className="text-blue-600 w-10 h-10" />,
                    title: "Step 1",
                    text: "Select your class",
                  },
                  {
                    icon: <Users className="text-blue-600 w-10 h-10" />,
                    title: "Step 2",
                    text: "Choose your stream",
                  },
                  {
                    icon: <CalendarDays className="text-blue-600 w-10 h-10" />,
                    title: "Step 3",
                    text: "Pick the day",
                  },
                  {
                    icon: <Clock className="text-blue-600 w-10 h-10" />,
                    title: "Step 4",
                    text: "View your timetable",
                  },
                ].map((step, index) => (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center bg-white p-5 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                  >
                    <div className="p-3 bg-blue-100 rounded-full mb-3">
                      {step.icon}
                    </div>
                    <h3 className="font-semibold text-blue-700">{step.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{step.text}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}
