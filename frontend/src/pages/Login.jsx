import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post(
        "/auth/login",
        form
      );

      login(data);

      toast.success("Login Successful");

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/70 dark:border-white/10 dark:bg-slate-900/90 dark:shadow-black/25"
      >
        <div className="mb-7 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-teal-500 text-xl font-black text-white shadow-lg shadow-teal-500/20">
            T
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in to manage your tasks.
          </p>
        </div>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
          value={form.email}
          required
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-4 w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-slate-950 placeholder:text-slate-400 transition focus:border-teal-400 focus:bg-white dark:border-white/10 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500"
          value={form.password}
          required
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button className="w-full rounded-lg bg-teal-500 p-3 font-black text-white shadow-lg shadow-teal-500/20 transition hover:bg-teal-600">
          Login
        </button>

        <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
          Don't have an account?
          <Link
            to="/register"
            className="ml-2 font-black text-teal-600 hover:text-teal-700 dark:text-teal-300"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
