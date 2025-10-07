export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white text-center py-3 mt-6 shadow-inner">
      <p className="text-sm">
        © {new Date().getFullYear()} School Timetable | All rights reserved.
      </p>
    </footer>
  );
}
