import { useNavigate } from "react-router";
import { Button } from "./components/ui/button";
import { useAuth } from "./context/useAuth";

function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="flex items-center justify-between border-b p-4">
        <h1 className="text-xl font-bold">Task Manager</h1>
        <div className="flex gap-2">
          {user ? (
            <Button onClick={logout} variant="destructive" size="sm">
              Logout
            </Button>
          ) : (
            <Button onClick={() => navigate("/login")} size="sm">
              Login
            </Button>
          )}
          <Button onClick={() => navigate("/admin")} variant="outline" size="sm">
            Dashboard
          </Button>
        </div>
      </nav>

      {/* Main Content - শুধু Button Center */}
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl mb-4 text-center">Welcome to the Task App</h2>

        {!user ? (
          <>
            <p className="text-gray-600 mb-8 text-center">Please log in to continue</p>
            {/* এই Button টা Center থাকবে */}
            <Button
              onClick={() => navigate("/login")}
              className="px-8 py-6 text-lg w-full max-w-xs mx-auto"
            >
              Login to Dashboard
            </Button>
          </>
        ) : (
          <>
            <p className="text-gray-600 mb-8 text-center">Welcome back, {user.email}!</p>
            {/* এই Button টা Center থাকবে */}
            <Button
              onClick={() => navigate("/admin")}
              className="px-8 py-6 text-lg w-full max-w-xs mx-auto"
            >
              Go to Dashboard
            </Button>
          </>
        )}
      </main>
    </div>
  );
}

export default App;