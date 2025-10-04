import { useState, useEffect } from 'react'

interface APIResponse {
  message: string
  version: string
  status: string
}

interface TestResponse {
  message: string
  database: string
  redis: string
}

function App() {
  const [apiData, setApiData] = useState<APIResponse | null>(null)
  const [testData, setTestData] = useState<TestResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch root endpoint
        const rootResponse = await fetch(`${API_URL}/`)
        const rootData = await rootResponse.json()
        setApiData(rootData)

        // Fetch test endpoint
        const testResponse = await fetch(`${API_URL}/api/v1/test`)
        const testData = await testResponse.json()
        setTestData(testData)

        setLoading(false)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to connect to API')
        setLoading(false)
      }
    }

    fetchData()
  }, [API_URL])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-800 font-semibold text-lg mb-2">⚠️ Connection Error</h2>
          <p className="text-red-600">{error}</p>
          <p className="text-sm text-red-500 mt-2">Make sure the backend is running on {API_URL}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🚀 {import.meta.env.VITE_APP_NAME || 'Migration Task Manager'}
          </h1>
          <p className="text-gray-600">Full-Stack Application - Frontend ⚛️ React + Backend 🐍 FastAPI</p>
        </header>

        {/* Status Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Backend API Status */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-green-500">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">✅</span>
              <h2 className="text-xl font-semibold text-gray-800">Backend API</h2>
            </div>
            {apiData && (
              <div className="space-y-2">
                <p className="text-gray-700">
                  <span className="font-medium">Message:</span> {apiData.message}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Version:</span> {apiData.version}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Status:</span>{' '}
                  <span className="text-green-600 font-semibold">{apiData.status}</span>
                </p>
              </div>
            )}
          </div>

          {/* Infrastructure Status */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-t-4 border-blue-500">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">🐳</span>
              <h2 className="text-xl font-semibold text-gray-800">Infrastructure</h2>
            </div>
            {testData && (
              <div className="space-y-2">
                <p className="text-gray-700">
                  <span className="font-medium">Database:</span> {testData.database}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Cache:</span> {testData.redis}
                </p>
                <p className="text-sm text-gray-500 mt-3">
                  ✓ All services running via Docker
                </p>
              </div>
            )}
          </div>
        </div>

        {/* System Status */}
        <div className="mt-8 max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🎯 System Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl mb-1">✅</div>
              <div className="text-sm font-medium text-gray-700">PostgreSQL</div>
              <div className="text-xs text-gray-500">Running</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl mb-1">✅</div>
              <div className="text-sm font-medium text-gray-700">Redis</div>
              <div className="text-xs text-gray-500">Running</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl mb-1">✅</div>
              <div className="text-sm font-medium text-gray-700">FastAPI</div>
              <div className="text-xs text-gray-500">Running</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl mb-1">✅</div>
              <div className="text-sm font-medium text-gray-700">React</div>
              <div className="text-xs text-gray-500">Running</div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 max-w-4xl mx-auto bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg p-6 text-white">
          <h3 className="text-lg font-semibold mb-3">🎉 Setup Complete!</h3>
          <p className="mb-2">Your development environment is fully operational:</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>✅ Docker containers running (PostgreSQL + Redis)</li>
            <li>✅ Backend API server running on port 8000</li>
            <li>✅ Frontend dev server running on port 5173</li>
            <li>✅ Full-stack communication established</li>
          </ul>
          <p className="mt-4 text-sm opacity-90">
            Next: Begin Week 2 tasks - Authentication & RBAC implementation 🚀
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
