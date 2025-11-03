export default function Services() {
  const services = [
    {
      title: 'For Customers',
      icon: '👤',
      description: 'Browse and discover the perfect room for your needs',
      features: [
        'Search through available rooms',
        'View detailed room information',
        'Easy application process',
        'Track your applications',
      ],
      color: 'blue',
    },
    {
      title: 'For Room Owners',
      icon: '🏠',
      description: 'Manage your rental properties efficiently',
      features: [
        'Post and manage your rooms',
        'View and respond to applications',
        'Track application statistics',
        'Update room information',
      ],
      color: 'green',
    },
    {
      title: 'For Companies',
      icon: '🏢',
      description: 'Centralized management for multiple properties',
      features: [
        'Comprehensive dashboard',
        'View all rooms and properties',
        'Monitor all applications',
        'Manage owners and customers',
      ],
      color: 'purple',
    },
  ];

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-600',
    green: 'bg-green-50 border-green-200 text-green-600',
    purple: 'bg-purple-50 border-purple-200 text-purple-600',
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h1>
        <p className="text-xl text-gray-600">
          Comprehensive solutions for all your room rental needs
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {services.map((service, index) => (
          <div
            key={index}
            className={`bg-white p-6 rounded-lg shadow-lg border-2 ${colorClasses[service.color]}`}
          >
            <div className="text-5xl mb-4 text-center">{service.icon}</div>
            <h2 className="text-2xl font-semibold mb-3 text-center">{service.title}</h2>
            <p className="text-gray-700 mb-4 text-center">{service.description}</p>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span className="text-gray-700 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <section className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-semibold text-blue-600 mb-6 text-center">
          Additional Features
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔍</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Advanced Search</h3>
              <p className="text-gray-600 text-sm">
                Find rooms by location, price range, amenities, and more
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Analytics Dashboard</h3>
              <p className="text-gray-600 text-sm">
                Track your rental performance with detailed statistics
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔔</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Notifications</h3>
              <p className="text-gray-600 text-sm">
                Get instant updates on applications and room status changes
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">💬</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Customer Support</h3>
              <p className="text-gray-600 text-sm">
                Our dedicated support team is here to help you 24/7
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-8 text-center">
        <a
          href="/login"
          className="inline-block px-8 py-3 bg-blue-500 text-white rounded-lg text-lg hover:bg-blue-600 transition-colors"
        >
          Get Started Today
        </a>
      </div>
    </div>
  );
}

