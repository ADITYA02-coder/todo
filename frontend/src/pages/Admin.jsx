import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  const fetchAdminData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        API.get("/admin/stats"),
        API.get("/admin/users"),
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data.users || []);
    } catch (error) {
      toast.error("Failed to load admin data");
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900/88">
          <h1 className="text-3xl font-black text-slate-950 dark:text-white">Admin Control Panel</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            View user and task statistics, and manage users from one place.
          </p>

          {stats ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-5 shadow-sm dark:bg-slate-950/80">
                <p className="text-sm text-slate-500 dark:text-slate-400">Users</p>
                <p className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{stats.userCount}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5 shadow-sm dark:bg-slate-950/80">
                <p className="text-sm text-slate-500 dark:text-slate-400">Tasks</p>
                <p className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{stats.taskCount}</p>
              </div>
            </div>
          ) : null}
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900/88">
          <h2 className="text-2xl font-black text-slate-950 dark:text-white">Users</h2>
          <div className="mt-4 space-y-4">
            {users.map((user) => (
              <div key={user._id || user.id} className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src={user.profilePic || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                    alt={user.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-lg font-black text-slate-950 dark:text-white">{user.name}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
                  </div>
                  <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black uppercase text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {user.role}
                  </div>
                </div>
                <div className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  <p>Tasks: {user.tasks?.length ?? 0}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Admin;
