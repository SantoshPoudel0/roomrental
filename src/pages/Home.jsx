import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import bannerImage from '../assets/banner.jpg';

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="w-full">
      {/* Banner Hero Section */}
      <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full">
          {/* Left: Text content */}
          <div className="flex items-center justify-center px-6 md:px-10 bg-white">
            <div className="text-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
                Welcome to Ssquare Room Rental
              </h1>
              <p className="text-xl md:text-2xl mb-6 text-gray-700">
                Find your perfect room rental solution
              </p>
              {!isAuthenticated && (
                <Link
                  to="/login"
                  className="inline-block px-8 py-3 bg-blue-500 text-white rounded-lg text-lg hover:bg-blue-600 transition-colors"
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>

          {/* Right: Image */}
          <div className="w-full h-full flex items-center justify-center bg-gray-50">
            <img
              src={bannerImage}
              alt="Room Rental Banner"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4">

        {!isAuthenticated ? (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
              Who We Serve
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">👤</div>
                <h3 className="text-2xl font-semibold mb-4 text-blue-600">Customer</h3>
                <p className="text-gray-600 mb-4">
                  Browse and find rooms that suit your needs
                </p>
                <Link
                  to="/login"
                  className="inline-block px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                >
                  Get Started
                </Link>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🏠</div>
                <h3 className="text-2xl font-semibold mb-4 text-green-600">Room Owner</h3>
                <p className="text-gray-600 mb-4">
                  Post your rooms and manage applications
                </p>
                <Link
                  to="/login"
                  className="inline-block px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
                >
                  Get Started
                </Link>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🏢</div>
                <h3 className="text-2xl font-semibold mb-4 text-purple-600">Company</h3>
                <p className="text-gray-600 mb-4">
                  Manage all rooms, owners, and customers
                </p>
                <Link
                  to="/login"
                  className="inline-block px-6 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <></>
        )}

        {/* Features Section */}
        <div className="bg-gray-50 rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Why Choose Ssquare Room Rental?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🔒</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure & Trusted</h3>
              <p className="text-gray-600">
                Your data and transactions are secure with us
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Easy & Fast</h3>
              <p className="text-gray-600">
                Quick and simple process for finding or listing rooms
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">24/7 Support</h3>
              <p className="text-gray-600">
                Our support team is always here to help you
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

