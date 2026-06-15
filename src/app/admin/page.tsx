export default function AdminPage() {
  return (
    <div className="min-h-screen p-10">
      <h1 className="text-5xl font-bold text-pink-400 mb-10">
        Admin Dashboard ❤️
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-300 mb-3">
            Total Users
          </h2>

          <h3 className="text-5xl font-bold text-pink-400">
            120
          </h3>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-300 mb-3">
            Total Pages
          </h2>

          <h3 className="text-5xl font-bold text-pink-400">
            560
          </h3>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-300 mb-3">
            Reports
          </h2>

          <h3 className="text-5xl font-bold text-pink-400">
            9
          </h3>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-300 mb-3">
            Active Today
          </h2>

          <h3 className="text-5xl font-bold text-pink-400">
            87
          </h3>
        </div>
      </div>
    </div>
  );
}