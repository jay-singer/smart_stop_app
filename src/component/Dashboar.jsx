import { useState } from "react";

// Inline SVG Icons to replace react-icons/md
const DashboardIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 2a1 1 0 011 1v2.5a.5.5 0 01-1 0V3a1 1 0 01-1-1zm-4 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H7a1 1 0 01-1-1V6zm0 8a1 1 0 011-1h6a1 1 0 011 1v2a1 1 0 01-1 1H7a1 1 0 01-1-1v-2zm10 0a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1h-1a1 1 0 01-1-1v-2zm-4-4a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1h-1a1 1 0 01-1-1v-2zm0-4a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1h-1a1 1 0 01-1-1V6z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const DirectionsBusIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M5 8a.5.5 0 01.5-.5h9a.5.5 0 010 1h-9A.5.5 0 015 8zm-2-1a1 1 0 112 0v5a1 1 0 11-2 0V7zM7.5 4a1 1 0 00-1 1v8a1 1 0 001 1h5a1 1 0 001-1V5a1 1 0 00-1-1h-5zM17 7a1 1 0 10-2 0v5a1 1 0 102 0V7z"></path>
  </svg>
);

const RouteIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 2a1 1 0 011 1v1.17l2.12 2.12a2.5 2.5 0 11-3.54 3.54l-2.12-2.12V10a1 1 0 11-2 0V5a1 1 0 011-1h1a1 1 0 011 1v3.5l1.5-1.5a.5.5 0 01.707.707l-2.207 2.207a1 1 0 01-1.414 0L6 8.5V5a1 1 0 011-1h1a1 1 0 011 1v5.5l1.5 1.5a.5.5 0 01.707-.707L10.707 10H14a1 1 0 011 1v5a1 1 0 01-1 1h-1a1 1 0 01-1-1v-3.5l-1.5 1.5a.5.5 0 01-.707-.707l2.207-2.207a1 1 0 011.414 0L14 11.5V16a1 1 0 01-1 1h-1a1 1 0 01-1-1v-5.5l-1.5 1.5a.5.5 0 01-.707-.707L8.793 11z"></path>
  </svg>
);

const PeopleIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17.5 8a.5.5 0 00-.5.5v1a.5.5 0 00.5.5h1a.5.5 0 00.5-.5v-1a.5.5 0 00-.5-.5H17.5zM12 16a2 2 0 01-2-2v-1a2 2 0 012-2h2a2 2 0 012 2v1a2 2 0 01-2 2h-2zM4 16a2 2 0 01-2-2v-1a2 2 0 012-2h2a2 2 0 012 2v1a2 2 0 01-2 2H4z"></path>
  </svg>
);

const RefreshIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      d="M4 2a1 1 0 011 1v2a1 1 0 01-2 0V3a1 1 0 011-1zm14 0a1 1 0 011 1v2a1 1 0 01-2 0V3a1 1 0 011-1zM2 10a8 8 0 1116 0A8 8 0 012 10zm8 4a4 4 0 100-8 4 4 0 000 8z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const HistoryIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 9a1 1 0 011-1h1.5a1 1 0 011 1v4a1 1 0 01-1 1H9a1 1 0 01-1-1V9z"></path>
  </svg>
);

const LocationOnIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      d="M10 2a6 6 0 00-6 6c0 4.14 4.886 9.873 5.462 10.582a.5.5 0 00.076.082.5.5 0 00.076-.082C11.114 17.873 16 12.14 16 8a6 6 0 00-6-6zM10 11a3 3 0 110-6 3 3 0 010 6z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const BusAlertIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 2a1 1 0 011 1v3a1 1 0 01-2 0V3a1 1 0 011-1zm-4 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H7a1 1 0 01-1-1V6zm0 8a1 1 0 011-1h6a1 1 0 011 1v2a1 1 0 01-1 1H7a1 1 0 01-1-1v-2zm10 0a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1h-1a1 1 0 01-1-1v-2zm-4-4a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1h-1a1 1 0 01-1-1v-2zm0-4a1 1 0 011-1h1a1 1 0 011 1v2a1 1 0 01-1 1h-1a1 1 0 01-1-1V6z"></path>
  </svg>
);

const CreditCardIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v2H4V6zm0 4h12v4H4v-4z"></path>
  </svg>
);

const ArrowUpwardIcon = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z"
      clipRule="evenodd"
    ></path>
  </svg>
);

const statsData = [
  {
    label: "Total Passengers",
    value: "247",
    change: "+12% from yesterday",
    icon: PeopleIcon,
    color: "bg-blue-100 text-blue-700",
  },
  {
    label: "Active Routes",
    value: "3",
    change: "All routes operational",
    icon: LocationOnIcon,
    color: "bg-green-100 text-green-700",
  },
  {
    label: "Active Buses",
    value: "8",
    change: "+2 new today",
    icon: DirectionsBusIcon,
    color: "bg-purple-100 text-purple-700",
  },
  {
    label: "Tickets Sold",
    value: "532",
    change: "+5% this week",
    icon: CreditCardIcon,
    color: "bg-yellow-100 text-yellow-700",
  },
];

const navigationItems = [
  { label: "Dashboard", icon: <DashboardIcon /> },
  { label: "Routes", icon: <RouteIcon /> },
  { label: "Fleet", icon: <DirectionsBusIcon /> },
  { label: "Passengers", icon: <PeopleIcon /> },
];

export default function App() {
  const [active, setActive] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans text-gray-800">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-gray-800 p-6 shadow-xl z-20 transition-transform -translate-x-full md:relative md:translate-x-0">
        <div className="flex items-center mb-10">
          <div className="w-10 h-10 flex items-center justify-center bg-gray-700 rounded-xl mr-3 text-white text-2xl">
            <DirectionsBusIcon className="w-6 h-6" />
          </div>
          <span className="text-2xl font-bold text-white">Smart Stop</span>
        </div>
        <nav>
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => setActive(item.label)}
                  className={`flex items-center w-full px-4 py-2 rounded-xl transition-colors duration-200 ease-in-out ${
                    active === item.label
                      ? "bg-purple-600 text-white shadow-lg"
                      : "text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  <span className="text-lg font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Header */}
        <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
          <h1 className="text-2xl font-semibold text-gray-800">
            Bus Controller Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-600">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
              <span className="font-medium">ESP8266 Connected</span>
            </div>
            <button className="bg-emerald-500 text-white px-4 py-2 rounded-xl hover:bg-emerald-600 transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl">
              <RefreshIcon className="w-4 h-4" /> Refresh
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          {/* Stats Grid */}
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {statsData.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 transition-transform transform hover:scale-105"
              >
                <div className="flex justify-between items-start mb-3">
                  <p className="text-gray-500 text-sm font-medium">
                    {stat.label}
                  </p>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${stat.color}`}
                  >
                    {<stat.icon className="w-6 h-6" />}
                  </div>
                </div>
                <p className="text-4xl font-extrabold text-gray-900">
                  {stat.value}
                </p>
                <p className="text-emerald-500 text-sm mt-1 flex items-center gap-1">
                  <ArrowUpwardIcon className="w-4 h-4 inline-block" />
                  {stat.change}
                </p>
              </div>
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Active Routes */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 lg:col-span-2">
              <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <RouteIcon className="w-5 h-5 text-purple-600" /> Active Routes
              </h2>
              <ul className="divide-y divide-gray-200">
                {[
                  "Route A - City Center",
                  "Route B - Airport",
                  "Route C - Suburbs",
                ].map((route, idx) => (
                  <li
                    key={idx}
                    className="py-4 flex items-center justify-between text-gray-700"
                  >
                    <span className="text-lg font-medium">{route}</span>
                    <span className="text-sm font-semibold text-emerald-600 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>{" "}
                      Running
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fleet Status */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <DirectionsBusIcon className="w-5 h-5 text-purple-600" /> Fleet
                Status
              </h2>
              <ul className="space-y-4">
                {[
                  { name: "Bus 101", status: "Online" },
                  { name: "Bus 203", status: "Online" },
                  { name: "Bus 305", status: "Maintenance" },
                ].map((bus, idx) => (
                  <li key={idx} className="flex justify-between text-gray-700">
                    <span className="text-lg font-medium">{bus.name}</span>
                    <span
                      className={`text-sm font-semibold flex items-center gap-1 ${
                        bus.status.includes("Maintenance")
                          ? "text-amber-600"
                          : "text-emerald-600"
                      }`}
                    >
                      {bus.status.includes("Maintenance") ? (
                        <BusAlertIcon className="w-4 h-4" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                      )}
                      {bus.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <HistoryIcon className="w-5 h-5 text-purple-600" /> Recent
              Activity
            </h2>
            <ul className="divide-y divide-gray-200">
              {[
                "Passenger boarded Route A",
                "Bus 101 departed terminal",
                "Route B delayed due to traffic",
                "New ticket purchased online",
              ].map((activity, idx) => (
                <li key={idx} className="py-3 text-gray-600">
                  {activity}
                </li>
              ))}
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
