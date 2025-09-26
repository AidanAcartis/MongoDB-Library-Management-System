// frontend/src/pages/auth/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur de connexion");
        return;
      }

      // Sauvegarder le token et le rôle dans localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("user", JSON.stringify({
        id: data.user._id,
        name: data.user.name || data.user.firstname,
        email: data.user.email
      }));

      // Redirection selon le rôle
      if (data.user.role === "admin" || data.user.role === "super-admin") {
        navigate("/admin/home");
      } else {
        navigate("/users/home"); // ou page user
      }
    } catch (err) {
      setError("Erreur serveur : " + err.message);
    }
  };

  return (
    // <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm p-6 bg-white justify-center justify-items mt-30 ml-100 rounded shadow">

        <h2 className="text-2xl font-semibold text-black mb-4">Connexion</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-gray-300 rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border border-gray-300 rounded px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
            type="submit"
            className="bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 transition-colors"
            >
            Se connecter
            </button>
        </form>

        {/* Link to Signup */}
        <p className="mt-4 text-center text-gray-700">
            No account yet ?{" "}
            <Link to="/signup" className="text-blue-600 hover:underline">
            Register
            </Link>
        </p>
        {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
    // </div>
  );
}

export default Signup;
