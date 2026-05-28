import { useEffect, useState } from "react";
import api from "./api/axios";

const App = () => {
  const [healthData, setHealthData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await api.get("/health");
        setHealthData(res.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data || { message: "Failed to connect to server" });
        setHealthData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchHealth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Checking system health...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Connection Error</h2>
          <p className="text-gray-600">{error.message || "Unable to reach the server"}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white">System Health Monitor</h1>
                <p className="text-green-100 text-sm mt-1">Real-time server status</p>
              </div>
              <div className="bg-white/20 rounded-full p-2">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            {/* Status Badge */}
            <div className="flex justify-center">
              <div className={`px-4 py-2 rounded-full ${
                healthData?.success && healthData?.status === "healthy" 
                  ? "bg-green-100 text-green-700" 
                  : "bg-yellow-100 text-yellow-700"
              } font-semibold text-sm inline-flex items-center gap-2`}>
                <span className={`inline-block w-2 h-2 rounded-full ${
                  healthData?.success && healthData?.status === "healthy" ? "bg-green-500 animate-pulse" : "bg-yellow-500"
                }`}></span>
                {healthData?.status === "healthy" ? "All Systems Operational" : healthData?.status || "Unknown"}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Success Status */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    healthData?.success ? "bg-green-100" : "bg-red-100"
                  }`}>
                    {healthData?.success ? (
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wide">Status</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {healthData?.success ? "Success" : "Failed"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Uptime */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-100">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wide">Uptime</p>
                    <p className="text-lg font-semibold text-gray-800">
                      {Math.floor(healthData?.uptime || 0)} seconds
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Timestamp */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-purple-100">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Last Check</p>
                  <p className="text-sm text-gray-700 font-mono">
                    {healthData?.timestamp ? new Date(healthData.timestamp).toLocaleString() : "N/A"}
                  </p>
                </div>
              </div>
            </div>

            {/* Raw JSON (collapsible/optional) */}
            <details className="bg-gray-50 rounded-lg p-3 cursor-pointer">
              <summary className="text-sm text-gray-600 font-medium">View Raw Response</summary>
              <pre className="mt-3 text-xs bg-gray-900 text-green-400 p-3 rounded-lg overflow-x-auto">
                {JSON.stringify(healthData, null, 2)}
              </pre>
            </details>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              ✅ System is healthy and responding normally
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;