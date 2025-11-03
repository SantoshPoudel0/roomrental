export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-xl text-gray-600">
          Your trusted partner in room rental solutions
        </p>
      </div>

      <div className="space-y-8">
        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            At RoomRental, we are dedicated to connecting people with their perfect living spaces. 
            Our mission is to simplify the room rental process for customers, empower room owners 
            to efficiently manage their properties, and provide comprehensive solutions for companies 
            managing multiple rental properties.
          </p>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">What We Do</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We provide a comprehensive platform that bridges the gap between:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
            <li><strong>Customers</strong> seeking comfortable and affordable rental spaces</li>
            <li><strong>Room Owners</strong> looking to efficiently manage and rent out their properties</li>
            <li><strong>Companies</strong> managing multiple rental properties and need centralized control</li>
          </ul>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-2">🔒</div>
              <h3 className="font-semibold text-gray-800 mb-2">Trust & Security</h3>
              <p className="text-sm text-gray-600">
                We prioritize the security and privacy of all our users
              </p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="font-semibold text-gray-800 mb-2">Efficiency</h3>
              <p className="text-sm text-gray-600">
                Streamlined processes for quick and easy room rentals
              </p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-2">🤝</div>
              <h3 className="font-semibold text-gray-800 mb-2">Support</h3>
              <p className="text-sm text-gray-600">
                Dedicated customer support whenever you need it
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">Why Choose Us?</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Easy to Use</h3>
                <p className="text-gray-600 text-sm">
                  Intuitive interface designed for users of all technical levels
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">Comprehensive Management</h3>
                <p className="text-gray-600 text-sm">
                  Complete tools for managing rooms, applications, and tenants
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-bold">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-1">24/7 Access</h3>
                <p className="text-gray-600 text-sm">
                  Access your account and manage rentals anytime, anywhere
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

