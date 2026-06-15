"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { loginUser } from "@/services/authService";

export default function AdminLoginPage() {

  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = async () => {

    try {

      setLoading(true);

      const response =
        await loginUser(form);

      const token = response.data.token;

      const role = response.data.role;

      localStorage.setItem(
        "token",
        token
      );

      localStorage.setItem(
        "role",
        role
      );

      if (role !== "ADMIN") {

        alert("Access denied");

        return;
      }

      router.push(
        "/admin/dashboard"
      );

    } catch (error: any) {

      alert(
        error?.response?.data?.message ||
        "Login failed"
      );

    } finally {

      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fff7fb] flex items-center justify-center px-4">

      <div className="w-full max-w-[520px] bg-white rounded-[40px] border border-pink-100 p-10 shadow-[0_20px_60px_rgba(255,105,180,0.12)]">

        <div className="text-center mb-10">

          <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-pink-500 to-rose-500 mx-auto flex items-center justify-center text-white text-5xl shadow-lg mb-6">
            ❤️
          </div>

          <h1 className="text-5xl font-black text-[#09122C]">
            LoveVerse
          </h1>

          <p className="text-pink-500 font-bold text-lg mt-3">
            Admin Panel Login
          </p>

        </div>

        <div className="space-y-6">

          <input
            type="email"
            placeholder="Admin Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full h-16 rounded-2xl border border-pink-100 px-5 outline-none text-lg"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password:
                  e.target.value,
              })
            }
            className="w-full h-16 rounded-2xl border border-pink-100 px-5 outline-none text-lg"
          />

          <button
            onClick={submit}
            disabled={loading}
            className="w-full h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xl font-black shadow-lg"
          >
            {loading
              ? "Signing In..."
              : "Login Admin ❤️"}
          </button>

        </div>

      </div>

    </main>
  );
}