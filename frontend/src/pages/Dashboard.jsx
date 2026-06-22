import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  const DEFAULT_AVATAR =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  const [filters, setFilters] = useState({
    search: "",
    status: "",
    priority: "",
    sort: "newest",
  });

  const fetchTasks = async () => {
    try {
      const query = new URLSearchParams(filters).toString();

      const { data } = await API.get(
        `/tasks?${query}`
      );

      setTasks(data.tasks);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const createTask = async (form) => {
    try {
      await API.post("/tasks", form);

      toast.success("Task Created");

      fetchTasks();
    } catch (error) {
      toast.error("Task creation failed");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);

      toast.success("Task Deleted");

      fetchTasks();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  const updateStatus = async (task) => {
    try {
      let nextStatus = "Pending";

      if (task.status === "Pending") {
        nextStatus = "In Progress";
      } else if (
        task.status === "In Progress"
      ) {
        nextStatus = "Completed";
      } else {
        nextStatus = "Pending";
      }

      await API.put(`/tasks/${task._id}`, {
        status: nextStatus,
      });

      toast.success("Task Updated");

      fetchTasks();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  const initials =
    user?.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ME";

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/88">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {user?.profilePic ? (
                <img
                  src={user.profilePic || DEFAULT_AVATAR}
                  alt={user.name}
                  className="h-16 w-16 rounded-full object-cover"
                />
              ) : (
                <div className="grid h-16 w-16 place-items-center rounded-full bg-slate-900 text-xl font-black text-white dark:bg-teal-500">
                  {initials}
                </div>
              )}

              <div>
                <h1 className="text-2xl font-black text-slate-950 dark:text-white">
                  Welcome back, {user?.name || "User"}
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {user?.role === "admin" ? "Admin dashboard" : "Your task hub"}
                </p>
              </div>
            </div>

            <div className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Manage tasks, priorities, and progress.
            </div>
          </div>
        </div>
        <TaskForm onCreate={createTask} />

        {/* FILTERS */}
        <div className="bg-slate-800 p-5 rounded-lg mb-6 grid md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search tasks..."
            className="p-3 rounded bg-slate-700"
            value={filters.search}
            onChange={(e) =>
              setFilters({
                ...filters,
                search: e.target.value,
              })
            }
          />

          <select
            className="p-3 rounded bg-slate-700"
            value={filters.status}
            onChange={(e) =>
              setFilters({
                ...filters,
                status: e.target.value,
              })
            }
          >
            <option value="">
              All Status
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="In Progress">
              In Progress
            </option>

            <option value="Completed">
              Completed
            </option>
          </select>

          <select
            className="p-3 rounded bg-slate-700"
            value={filters.priority}
            onChange={(e) =>
              setFilters({
                ...filters,
                priority: e.target.value,
              })
            }
          >
            <option value="">
              All Priority
            </option>

            <option value="Low">
              Low
            </option>

            <option value="Medium">
              Medium
            </option>

            <option value="High">
              High
            </option>
          </select>

          <select
            className="p-3 rounded bg-slate-700"
            value={filters.sort}
            onChange={(e) =>
              setFilters({
                ...filters,
                sort: e.target.value,
              })
            }
          >
            <option value="newest">
              Newest
            </option>

            <option value="oldest">
              Oldest
            </option>

            <option value="priority">
              Priority
            </option>
          </select>
        </div>

        {/* TASKS */}
        <div className="grid md:grid-cols-3 gap-5">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onDelete={deleteTask}
                onStatusChange={updateStatus}
              />
            ))
          ) : (
            <h2 className="text-center text-xl">
              No Tasks Found
            </h2>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;