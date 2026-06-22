import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const { darkMode, setDarkMode } = useTheme();

  const initials =
    user?.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ME";

  const DEFAULT_AVATAR =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/78 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-500 text-lg font-black text-white shadow-lg shadow-teal-500/20">
            T
          </span>

          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-950 dark:text-white">
              TaskBoard
            </h1>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Plan. Prioritize. Finish.
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-lg border border-slate-300 bg-slate-200 p-2 text-slate-950 transition hover:border-teal-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:bg-slate-700"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M12 2a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 16a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1Zm10-5a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1Zm-16 1a1 1 0 0 1-1-1H3a1 1 0 1 1 0 2h2a1 1 0 0 1 1-1Zm12.364-7.364a1 1 0 0 1 0 1.414L17.05 8.05a1 1 0 1 1-1.414-1.414l1.314-1.314a1 1 0 0 1 1.414 0Zm-10.728 10.728a1 1 0 0 1 0 1.414L6.322 18.05a1 1 0 0 1-1.414-1.414l1.314-1.314a1 1 0 0 1 1.414 0Zm10.728 0a1 1 0 0 1-1.414 0l-1.314-1.314a1 1 0 0 1 1.414-1.414l1.314 1.314a1 1 0 0 1 0 1.414Zm-10.728-10.728a1 1 0 0 1-1.414 0L5.05 6.636A1 1 0 1 1 6.464 5.222l1.314 1.314a1 1 0 0 1 0 1.414ZM12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M21.752 15.002A9.718 9.718 0 0 1 12 22C6.477 22 2 17.523 2 12c0-4.541 3.153-8.363 7.435-9.438a1 1 0 0 1 1.112 1.354A7.025 7.025 0 0 0 9 12a7 7 0 0 0 7 7 7.025 7.025 0 0 0 8.084-5.547 1 1 0 0 1 1.354-1.112 9.783 9.783 0 0 1 1.314 2.661Z" />
              </svg>
            )}
          </button>

          <Link
            to="/profile"
            className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 transition hover:border-teal-300 dark:border-white/10 dark:bg-slate-900 dark:hover:border-teal-400"
          >
            {user?.profilePic ? (
              <img
                src={user.profilePic || DEFAULT_AVATAR}
                alt=""
                className="h-9 w-9 rounded-full object-cover"
              />
            ) : (
              <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-xs font-black text-white dark:bg-teal-500">
                {initials}
              </span>
            )}

            <span className="min-w-0">
              <span className="block max-w-32 truncate text-sm font-bold text-slate-900 dark:text-white">
                {user?.name || "Profile"}
              </span>
              <span className="block text-xs capitalize text-slate-500 dark:text-slate-400">
                {user?.role || "member"}
              </span>
            </span>
          </Link>

          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-teal-300 hover:text-teal-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400"
            >
              Admin
            </Link>
          )}

          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-black text-white shadow-lg shadow-rose-500/20 transition hover:bg-rose-600"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
