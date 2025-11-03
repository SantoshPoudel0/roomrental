import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function OwnerDashboard() {
  const [rooms, setRooms] = useState([]);

  // Mock data - Replace with actual API call
  useEffect(() => {
    const mockRooms = [
      {
        id: 1,
        title: 'Cozy Studio Apartment',
        location: 'Downtown',
        price: 500,
        status: 'available',
        applications: 3,
      },
      {
        id: 2,
        title: 'Spacious 2BR Apartment',
        location: 'Suburbs',
        price: 800,
        status: 'rented',
        applications: 5,
      },
    ];
    setRooms(mockRooms);
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Rooms</h1>
        <Link
          to="/owner/rooms/new"
          className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Add New Room
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold">{room.title}</h3>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  room.status === 'available'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {room.status}
              </span>
            </div>
            
            <p className="text-gray-600 mb-2">{room.location}</p>
            <p className="text-2xl font-bold text-blue-600 mb-4">
              ${room.price}/month
            </p>

            <div className="mb-4">
              <p className="text-gray-700">
                Applications: <span className="font-semibold">{room.applications}</span>
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                to={`/owner/rooms/${room.id}`}
                className="flex-1 px-4 py-2 bg-blue-500 text-white rounded text-center hover:bg-blue-600"
              >
                View Details
              </Link>
              <Link
                to={`/owner/rooms/${room.id}/applications`}
                className="flex-1 px-4 py-2 bg-purple-500 text-white rounded text-center hover:bg-purple-600"
              >
                Applications ({room.applications})
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

