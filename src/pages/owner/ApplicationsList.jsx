import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function ApplicationsList() {
  const { roomId } = useParams();
  const [applications, setApplications] = useState([]);

  // Mock data - Replace with actual API call
  useEffect(() => {
    const mockApplications = [
      {
        id: 1,
        customerName: 'Alice Johnson',
        customerEmail: 'alice@example.com',
        customerPhone: '123-456-7890',
        appliedDate: '2024-01-15',
        status: 'pending',
      },
      {
        id: 2,
        customerName: 'Bob Williams',
        customerEmail: 'bob@example.com',
        customerPhone: '123-456-7891',
        appliedDate: '2024-01-16',
        status: 'pending',
      },
    ];
    setApplications(mockApplications);
  }, [roomId]);

  const handleStatusChange = (applicationId, newStatus) => {
    // Handle status change logic
    setApplications(
      applications.map((app) =>
        app.id === applicationId ? { ...app, status: newStatus } : app
      )
    );
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Room Applications</h1>

      <div className="space-y-4">
        {applications.map((application) => (
          <div
            key={application.id}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold">{application.customerName}</h3>
                <p className="text-gray-600">{application.customerEmail}</p>
                <p className="text-gray-600">{application.customerPhone}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  application.status === 'approved'
                    ? 'bg-green-100 text-green-800'
                    : application.status === 'rejected'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {application.status}
              </span>
            </div>

            <p className="text-gray-600 mb-4">
              Applied on: {application.appliedDate}
            </p>

            <div className="flex gap-2">
              <button
                onClick={() => handleStatusChange(application.id, 'approved')}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                disabled={application.status === 'approved'}
              >
                Approve
              </button>
              <button
                onClick={() => handleStatusChange(application.id, 'rejected')}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                disabled={application.status === 'rejected'}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

