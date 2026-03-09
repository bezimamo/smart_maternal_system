export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Smart Maternal System
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">Ambulance Dashboard</h2>
            <p className="text-gray-600 mb-4">Manage emergency medical services and ambulance dispatch</p>
            <a href="/ambulance" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Access Dashboard
            </a>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-4 text-green-600">Midwife Dashboard</h2>
            <p className="text-gray-600 mb-4">Patient management and maternal care coordination</p>
            <a href="/midwife" className="inline-block bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Access Dashboard
            </a>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-semibold mb-4 text-purple-600">Wered Dashboard</h2>
            <p className="text-gray-600 mb-4">Administrative oversight and system management</p>
            <a href="/wered" className="inline-block bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
              Access Dashboard
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
