"use client";

import Link from "next/link";
import AdminProtected from "@/components/admin/AdminProtected";
import StatsCard from "@/components/dashboard/StatsCard";
import useAdminStats from "@/hooks/useAdminStats";

import { FiUsers, FiHeart, FiFlag, FiTrendingUp } from "react-icons/fi";

export default function AdminPage() {
  const { stats, loading, error } = useAdminStats();
  const totalUsers = stats?.totalUsers ?? "—";
  const totalProposals = stats?.totalProposals ?? "—";
  const totalReports = stats?.blockedUsers ?? "—";
  const activeNow = stats?.activeProposals ?? "—";

  return (
    <AdminProtected>
      <main className="min-h-screen bg-gray-50 text-slate-900">
        <div className="border-b bg-white">
          <div className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-pink-600 uppercase tracking-wide">LoveVerse Admin</h1>
              <p className="text-2xl font-black">Control Center</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/admin/surprises" className="px-4 py-2 bg-pink-500 text-white rounded-lg text-sm font-semibold">Manage Surprises</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-5xl px-6 py-8">
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            <StatsCard title="Users" icon={<FiUsers />} value={loading ? "Loading" : totalUsers} />
            <StatsCard title="Pages" icon={<FiHeart />} value={loading ? "Loading" : totalProposals} />
            <StatsCard title="Reports" icon={<FiFlag />} value={loading ? "Loading" : totalReports} />
            <StatsCard title="Active" icon={<FiTrendingUp />} value={loading ? "Loading" : activeNow} />
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="bg-white rounded-xl p-6 border">
              <h2 className="text-xl font-bold mb-2">Recent Activity</h2>
              <p className="text-sm text-slate-500 mb-4">Latest events from the platform.</p>

              {loading && <p className="text-sm text-slate-500">Loading...</p>}
              {error && <p className="text-sm text-red-500">Failed to load activity.</p>}

              {!loading && !error && stats?.recentActivities?.length ? (
                <ul className="space-y-3">
                  {stats.recentActivities.map((item: any, idx: number) => (
                    <li key={idx} className="p-3 rounded-md bg-gray-50 border">
                      <div className="text-sm font-semibold">{item.message}</div>
                      <div className="text-xs text-slate-400 mt-1">{new Date(item.date).toLocaleString()}</div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">No recent activity available.</p>
              )}
            </section>

            <aside className="bg-white rounded-xl p-6 border">
              <h2 className="text-xl font-bold mb-2">Quick Actions</h2>
              <p className="text-sm text-slate-500 mb-4">Common admin tasks.</p>
              <div className="space-y-3">
                <Link href="/admin/surprises" className="block w-full text-center px-4 py-2 bg-pink-500 text-white rounded-md">Manage Surprises</Link>
                <button className="w-full px-4 py-2 border rounded-md">Open Settings</button>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </AdminProtected>
  );
}
