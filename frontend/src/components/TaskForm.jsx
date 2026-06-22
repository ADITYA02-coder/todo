import { useState } from "react";

const TaskForm = ({ onCreate }) => {
  const initialForm = {
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    labels: [],
  };

  const [form, setForm] = useState({
    ...initialForm,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    onCreate({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      labels: form.labels || [],
    });

    setForm(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/90"
    >
      <div className="mb-5">
        <p className="text-sm font-bold uppercase text-teal-600 dark:text-teal-400">
          Quick capture
        </p>
        <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
          Add a task
        </h2>
      </div>

      <input
        type="text"
        placeholder="Task title"
        className="mb-4 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-slate-50 dark:focus:bg-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
        value={form.title}
        required
        onChange={(e) =>
          setForm({
            ...form,
            title: e.target.value,
          })
        }
      />

      <textarea
        placeholder="Description"
        className="mb-4 min-h-28 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-slate-50 dark:focus:bg-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
        value={form.description}
        onChange={(e) =>
          setForm({
            ...form,
            description: e.target.value,
          })
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
            Priority
          </span>
          <select
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 transition focus:border-teal-400 focus:bg-slate-50 dark:focus:bg-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white"
            value={form.priority}
            onChange={(e) =>
              setForm({
                ...form,
                priority: e.target.value,
              })
            }
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
            Due date
          </span>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 transition focus:border-teal-400 focus:bg-slate-50 dark:focus:bg-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white"
            value={form.dueDate}
            onChange={(e) =>
              setForm({
                ...form,
                dueDate: e.target.value,
              })
            }
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
          Labels
        </span>
        <select
          multiple
          className="my-4 h-40 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 transition focus:border-teal-400 focus:bg-slate-50 dark:focus:bg-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white"
          value={form.labels}
          onChange={(e) => {
            const selected = Array.from(
              e.target.selectedOptions,
              (option) => option.value
            );
            setForm({
              ...form,
              labels: selected,
            });
          }}
        >
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Urgent">Urgent</option>
          <option value="Study">Study</option>
          <option value="Health">Health</option>
          <option value="Finance">Finance</option>
          <option value="Shopping">Shopping</option>
        </select>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          Hold Ctrl (Windows) or Command (Mac) to select multiple labels.
        </p>
      </label>

      <button className="w-full rounded-lg bg-teal-500 px-5 py-3 font-black text-white shadow-lg shadow-teal-500/20 transition hover:bg-teal-600">
        Create Task
      </button>
    </form>
  );
};

export default TaskForm;
