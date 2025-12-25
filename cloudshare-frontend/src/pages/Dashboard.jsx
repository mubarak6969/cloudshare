import { useAuth, SignOutButton } from "@clerk/clerk-react";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const { getToken, isLoaded, userId } = useAuth();
  const [backendResponse, setBackendResponse] = useState("Loading...");

  useEffect(() => {
    const callBackend = async () => {
      const token = await getToken();

      const res = await fetch("http://localhost:8081/api/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const text = await res.text();
      setBackendResponse(text);
    };

    if (isLoaded) {
      callBackend();
    }
  }, [isLoaded, getToken]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold text-blue-500">Dashboard</h1>

      <p className="text-lg text-gray-300">
        Frontend Clerk User ID:
      </p>
      <p className="text-green-400 font-mono">{userId}</p>

      <p className="text-lg text-gray-300 mt-6">
        Backend Response:
      </p>
      <p className="text-yellow-400 font-mono text-center px-6">
        {backendResponse}
      </p>

      <SignOutButton>
        <button className="mt-6 rounded-lg bg-red-600 px-6 py-2 hover:bg-red-700">
          Logout
        </button>
      </SignOutButton>
    </div>
  );
};

export default Dashboard;
