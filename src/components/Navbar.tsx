import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <div className="bg-white dark:bg-gray-800 shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold dark:text-white">
        Dashboard
      </h1>
      <ThemeToggle />
    </div>
  );
}
