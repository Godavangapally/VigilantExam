import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white dark:bg-gray-800 shadow-md p-6">
      <h2 className="text-2xl font-bold mb-8 text-blue-600">
        VIGILANTEX
      </h2>

      <nav className="flex flex-col gap-4">
        <Link
          to="/student"
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
        >
          Student Dashboard
        </Link>

        <Link
          to="/teacher"
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
        >
          Teacher Dashboard
        </Link>

        <Link
          to="/"
          className="text-gray-700 dark:text-gray-200 hover:text-blue-600"
        >
          Home
        </Link>
      </nav>
    </div>
  );
}
