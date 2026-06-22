import {
  useCallback,
  useEffect,
  useState,
} from "react";

import API from "../api/axios";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";

const Profile = () => {
  const { updateUser } = useAuth();

  const [form, setForm] =
    useState({
      name: "",
      bio: "",
      profilePic: "",
    });

  const fetchProfile =
    useCallback(
    async () => {
      try {
        const { data } =
          await API.get(
            "/users/profile"
          );

        setForm(data.user);
      } catch {
        toast.error(
          "Failed to load profile"
        );
      }
    },
    []
  );

  useEffect(() => {
    const profileTimer = window.setTimeout(() => {
      fetchProfile();
    }, 0);

    return () => window.clearTimeout(profileTimer);
  }, [fetchProfile]);

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const { data } = await API.put(
          "/users/profile",
          form
        );

        updateUser(data.user);

        toast.success(
          "Profile Updated"
        );
      } catch {
        toast.error(
          "Update Failed"
        );
      }
    };

  const initials =
    form.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "ME";

  return (
    <>
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          <aside className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-slate-900/88">
            {form.profilePic ? (
              <img
                src={form.profilePic}
                alt=""
                className="mx-auto h-28 w-28 rounded-full object-cover shadow-lg"
              />
            ) : (
              <span className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-slate-950 text-3xl font-black text-white shadow-lg dark:bg-teal-500">
                {initials}
              </span>
            )}

            <h2 className="mt-5 break-words text-2xl font-black text-slate-950 dark:text-white">
              {form.name || "Your profile"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {form.bio || "Add a short bio so your workspace feels personal."}
            </p>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900/88"
          >
            <p className="text-sm font-black uppercase text-teal-600 dark:text-teal-400">
              Account
            </p>
            <h1 className="mt-1 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
              Profile settings
            </h1>

            <label className="mt-6 block">
              <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
                Name
              </span>
              <input
                type="text"
                placeholder="Name"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                value={form.name || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />
            </label>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
                Profile image URL
              </span>
              <input
                type="text"
                placeholder="https://..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                value={form.profilePic || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    profilePic: e.target.value,
                  })
                }
              />
            </label>

            <div className="mt-4">
              <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
                Upload profile picture
              </span>
              <input
                type="file"
                accept="image/*"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 transition focus:border-teal-400 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-white"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    setForm({
                      ...form,
                      profilePic: reader.result,
                    });
                  };
                  reader.readAsDataURL(file);
                }}
              />
            </div>

            <label className="mt-4 block">
              <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">
                Bio
              </span>
              <textarea
                placeholder="Bio"
                className="min-h-36 w-full resize-y rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
                value={form.bio || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    bio: e.target.value,
                  })
                }
              />
            </label>

            <button className="mt-5 rounded-lg bg-teal-500 px-5 py-3 font-black text-white shadow-lg shadow-teal-500/20 transition hover:bg-teal-600">
              Save profile
            </button>
          </form>
        </div>
      </main>
    </>
  );
};

export default Profile;
