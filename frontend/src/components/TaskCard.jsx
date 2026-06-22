const TaskCard = ({ task, onDelete, onStatusChange }) => {
  const statusStyles = {
    Pending:
      "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/20",
    "In Progress":
      "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-400/10 dark:text-sky-200 dark:ring-sky-400/20",
    Completed:
      "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:ring-emerald-400/20",
  };

  const priorityStyles = {
    Low: "text-slate-500 dark:text-slate-400",
    Medium: "text-teal-700 dark:text-teal-300",
    High: "text-rose-600 dark:text-rose-300",
  };

  const dueDate = task.dueDate
    ? new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(task.dueDate))
    : null;

  return (
    <article className="flex min-h-64 flex-col rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-xl hover:shadow-slate-200/70 dark:border-white/10 dark:bg-slate-900/88 dark:hover:border-teal-400 dark:hover:shadow-black/20">
      <div className="flex items-start justify-between gap-3">
        <h2 className="break-words text-xl font-black tracking-tight text-slate-950 dark:text-white">
          {task.title}
        </h2>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-black ring-1 ${
            statusStyles[task.status] || statusStyles.Pending
          }`}
        >
          {task.status}
        </span>
      </div>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
        {task.description || "No description added yet."}
      </p>

      {task.labels?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {task.labels.map((label, index) => (
            <span
              key={`${label}-${index}`}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-300"
            >
              {label}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm dark:border-white/10">
        <span className={`font-black ${priorityStyles[task.priority]}`}>
          {task.priority} priority
        </span>

        {dueDate && (
          <span className="font-bold text-slate-500 dark:text-slate-400">
            Due {dueDate}
          </span>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onStatusChange(task)}
          className="rounded-lg bg-slate-950 px-3 py-2 text-sm font-black text-white transition hover:bg-teal-600 dark:bg-white dark:text-slate-950 dark:hover:bg-teal-200"
        >
          Move status
        </button>

        <button
          type="button"
          onClick={() => onDelete(task._id)}
          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-black text-rose-600 transition hover:bg-rose-100 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200 dark:hover:bg-rose-400/20"
        >
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
