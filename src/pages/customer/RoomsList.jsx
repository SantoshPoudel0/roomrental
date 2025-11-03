import { useState, useEffect } from 'react';

export default function RoomsList() {
  const [rooms, setRooms] = useState([]);

  // Mock data - Replace with actual API call
  useEffect(() => {
    const mockRooms = [
      {
        id: 1,
        title: 'Cozy Studio Apartment',
        location: 'Downtown',
        price: 500,
        description: 'Beautiful studio apartment in the heart of the city',
        owner: 'John Doe',
        amenities: ['WiFi', 'Parking', 'Furnished'],
      },
      {
        id: 2,
        title: 'Spacious 2BR Apartment',
        location: 'Suburbs',
        price: 800,
        description: 'Large 2 bedroom apartment with balcony',
        owner: 'Jane Smith',
        amenities: ['WiFi', 'AC', 'Furnished', 'Balcony'],
      },
    ];
    setRooms(mockRooms);
  }, []);

  const handleApply = (roomId) => {
    // Handle application logic
    alert(`Application submitted for room ${roomId}`);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Available Rooms</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{room.title}</h3>
              <p className="text-gray-600 mb-2">{room.location}</p>
              <p className="text-2xl font-bold text-blue-600 mb-2">
                ${room.price}/month
              </p>
              <p className="text-gray-700 mb-4">{room.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {room.amenities.map((amenity, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                  >
                    {amenity}
                  </span>
                ))}
              </div>

              <div className="text-sm text-gray-500 mb-4">
                Owner: {room.owner}
              </div>

              <button
                onClick={() => handleApply(room.id)}
                className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Apply for Room
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

