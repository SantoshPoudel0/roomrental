import { useState, useEffect } from 'react';

export default function CompanyDashboard() {
  const [stats, setStats] = useState({
    totalRooms: 0,
    totalOwners: 0,
    totalCustomers: 0,
    totalApplications: 0,
  });

  // Mock data - Replace with actual API call
  useEffect(() => {
    setStats({
      totalRooms: 25,
      totalOwners: 10,
      totalCustomers: 50,
      totalApplications: 75,
    });
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Company Dashboard</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-gray-600 mb-2">Total Rooms</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalRooms}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-gray-600 mb-2">Room Owners</h3>
          <p className="text-3xl font-bold text-green-600">{stats.totalOwners}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-gray-600 mb-2">Customers</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.totalCustomers}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-gray-600 mb-2">Applications</h3>
          <p className="text-3xl font-bold text-orange-600">{stats.totalApplications}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">All Rooms</h2>
          <p className="text-gray-600">View and manage all rooms in the system</p>
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            View All Rooms
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Room Owners</h2>
          <p className="text-gray-600">Manage all room owners</p>
          <button className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            View All Owners
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Customers</h2>
          <p className="text-gray-600">View all registered customers</p>
          <button className="mt-4 px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600">
            View All Customers
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">Applications</h2>
          <p className="text-gray-600">Monitor all room applications</p>
          <button className="mt-4 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600">
            View All Applications
          </button>
        </div>
      </div>
    </div>
  );
}

