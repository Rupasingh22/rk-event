import { useEffect, useState } from "react";
import {
  FaUserShield,
  FaUsers,
  FaCalendarAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { Menu, X } from "lucide-react";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("users");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("admin")) {
      window.location.href = "/admin-login";
    }

    loadStats();
    loadUsers();
    loadBookings();
  }, []);

  const loadStats = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/admin-stats/");

    const data = await res.json();
    setStats(data);
  };

  const loadUsers = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/users/");

    const data = await res.json();
    setUsers(data);
  };

  const loadBookings = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/bookings/");

    const data = await res.json();
    setBookings(data);
  };

  const deleteUser = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/delete-user/${id}/`);

    loadUsers();
    loadStats();
  };

  const deleteBooking = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/delete-booking/${id}/`);

    loadBookings();
    loadStats();
  };

  const logout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/admin-login";
  };

  const selectTab = (tab) => {
    setActiveTab(tab);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#08141b]">
      {/* Mobile Sidebar Header */}
      <div className="lg:hidden bg-[#0d1f29] border-b border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FaUserShield size={28} className="text-cyan-400" />
          <h1 className="text-white text-xl font-bold">Admin</h1>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white hover:text-cyan-400 p-2"
          aria-label="Toggle Admin Menu"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${sidebarOpen ? "flex" : "hidden"} lg:flex w-full lg:w-72 bg-[#0d1f29] flex-col justify-between shadow-xl shrink-0`}>
        <div>
          <div className="hidden lg:block p-8 border-b border-gray-700">
            <div className="flex items-center gap-3">
              <FaUserShield size={35} className="text-cyan-400" />

              <h1 className="text-white text-2xl font-bold">Admin</h1>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <button
              onClick={() => selectTab("users")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === "users"
                  ? "bg-cyan-500 text-black font-bold"
                  : "bg-[#132a36] text-white"
              }`}
            >
              <FaUsers />
              Manage Users
            </button>

            <button
              onClick={() => selectTab("events")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === "events"
                  ? "bg-cyan-500 text-black font-bold"
                  : "bg-[#132a36] text-white"
              }`}
            >
              <FaCalendarAlt />
              Manage Events
            </button>
          </div>
        </div>

        <div className="p-5">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        <h1 className="text-white text-2xl sm:text-4xl font-bold mb-6 sm:mb-8">Admin Dashboard</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#0d1f29] p-6 rounded-xl">
            <h2 className="text-gray-400">Total Users</h2>

            <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 mt-2">
              {stats.totalUsers}
            </h1>
          </div>

          <div className="bg-[#0d1f29] p-6 rounded-xl">
            <h2 className="text-gray-400">Total Bookings</h2>

            <h1 className="text-4xl sm:text-5xl font-bold text-cyan-400 mt-2">
              {stats.totalBookings}
            </h1>
          </div>
        </div>

        {/* USERS */}
        {activeTab === "users" && (
          <div className="bg-[#0d1f29] rounded-xl p-4 sm:p-6 overflow-x-auto">
            <h2 className="text-white text-xl sm:text-2xl mb-6">Manage Users</h2>

            <table className="w-full min-w-[500px] text-white">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-3 px-3">Name</th>
                  <th className="px-3">Email</th>
                  <th className="px-3">Phone</th>
                  <th className="px-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="text-center border-b border-gray-800"
                  >
                    <td className="py-4 px-3">{user.name}</td>
                    <td className="px-3">{user.email}</td>
                    <td className="px-3">{user.phone}</td>

                    <td className="px-3">
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="bg-red-600 px-4 py-2 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* EVENTS */}
        {activeTab === "events" && (
          <div className="bg-[#0d1f29] rounded-xl p-4 sm:p-6 overflow-x-auto">
            <h2 className="text-white text-xl sm:text-2xl mb-6">Manage Events</h2>

            <table className="w-full min-w-[640px] text-white">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="py-3 px-3">Name</th>
                  <th className="px-3">Email</th>
                  <th className="px-3">Event</th>
                  <th className="px-3">Date</th>
                  <th className="px-3">Guests</th>
                  <th className="px-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((event) => (
                  <tr
                    key={event.id}
                    className="text-center border-b border-gray-800"
                  >
                    <td className="py-4 px-3">{event.name}</td>
                    <td className="px-3">{event.email}</td>
                    <td className="px-3">{event.eventType}</td>
                    <td className="px-3">{event.date}</td>
                    <td className="px-3">{event.guests}</td>

                    <td className="px-3">
                      <button
                        onClick={() => deleteBooking(event.id)}
                        className="bg-red-600 px-4 py-2 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
