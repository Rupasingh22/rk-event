import React, { useState } from "react";
import { Link } from "react-router-dom";
import { User, CalendarDays, Ticket, LogOut, Settings, Menu, X } from "lucide-react";

import BookingHistory from "./BookingHistory";
import MyBooking from "./MyBooking";
import ProfileSettings from "./ProfileSettings";
function Dashboard() {
  const [activePage, setActivePage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const selectPage = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#08141b] flex flex-col lg:flex-row">
      {/* Mobile Sidebar Header */}
      <div className="lg:hidden bg-[#0d1f29] border-b border-cyan-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center shrink-0">
            <User size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white text-base font-bold leading-tight">{user?.name || "Customer"}</h2>
            <p className="text-gray-400 text-xs">Event Customer</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-white hover:text-cyan-400 p-2"
          aria-label="Toggle Dashboard Menu"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${sidebarOpen ? "block" : "hidden"} lg:block w-full lg:w-80 bg-[#0d1f29] border-b lg:border-b-0 lg:border-r border-cyan-900 p-6 shrink-0`}>
        <div className="hidden lg:flex flex-col items-center">
          <div className="w-28 h-28 rounded-full bg-cyan-500 flex items-center justify-center">
            <User size={55} className="text-white" />
          </div>

          <h2 className="text-white text-2xl font-bold mt-4">{user?.name}</h2>

          <p className="text-gray-400 text-sm">Event Customer</p>
        </div>

        <div className="lg:mt-4 space-y-3">
          <Link
            onClick={() => selectPage("home")}
            className="flex items-center gap-3 p-4 rounded-xl text-white hover:bg-cyan-600 transition cursor-pointer"
          >
            <User size={20} />
            Dashboard
          </Link>

          <Link
            onClick={() => selectPage("BookingHistory")}
            className="flex items-center gap-3 p-4 rounded-xl text-white hover:bg-cyan-600 transition cursor-pointer"
          >
            <CalendarDays size={20} />
            Booking History
          </Link>
          <Link
            onClick={() => selectPage("booking")}
            className="flex items-center gap-3 p-4 rounded-xl text-white hover:bg-cyan-600 transition cursor-pointer"
          >
            <Ticket size={20} />
            My Booking
          </Link>

          <Link
            onClick={() => selectPage("settings")}
            className="flex items-center gap-3 p-4 rounded-xl text-white hover:bg-cyan-600 transition cursor-pointer"
          >
            <Settings size={20} />
            Profile Settings
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">
        {activePage === "home" && (
          <>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              Welcome Back, {user?.name} 👋
            </h1>

            <p className="text-gray-400 mt-3">
              Manage your bookings and events from one place.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 sm:mt-10">
              <div className="bg-[#0d1f29] p-6 rounded-3xl border border-cyan-900">
                <h3 className="text-gray-400">Total Bookings</h3>
                <h2 className="text-cyan-400 text-4xl font-bold mt-3">12</h2>
              </div>

              <div className="bg-[#0d1f29] p-6 rounded-3xl border border-cyan-900">
                <h3 className="text-gray-400">Upcoming Events</h3>
                <h2 className="text-cyan-400 text-4xl font-bold mt-3">5</h2>
              </div>

              <div className="bg-[#0d1f29] p-6 rounded-3xl border border-cyan-900">
                <h3 className="text-gray-400">Completed Events</h3>
                <h2 className="text-cyan-400 text-4xl font-bold mt-3">7</h2>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 bg-[#0d1f29] rounded-3xl p-5 sm:p-8 border border-cyan-900">
              <h2 className="text-white text-2xl font-bold">Recent Activity</h2>

              <div className="mt-6 text-gray-300">
                No recent bookings available.
              </div>
            </div>
          </>
        )}

        {activePage === "BookingHistory" && <BookingHistory />}

        {activePage === "booking" && <MyBooking />}

        {activePage === "settings" && <ProfileSettings />}
      </div>
    </div>
  );
}

export default Dashboard;
