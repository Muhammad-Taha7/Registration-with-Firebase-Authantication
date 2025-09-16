import { useEffect, useState } from "react";
import {
  getAuth,
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { initializeApp } from "firebase/app";

// 🔹 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDHGiJyriRpz09ANhkjyc5wpAOYCFUHV0I",
  authDomain: "registration-244e2.firebaseapp.com",
  projectId: "registration-244e2",
  appId: "1:30608387108:web:e98fefb93a24783879bcb1",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

export const Register = () => {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [popup, setPopup] = useState(""); // 🔹 animation ke liye state

  // 🔹 Auth Listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
    return () => unsub();
  }, []);

  // 🔹 Animation popup function
  const showPopup = (text) => {
    setPopup(text);
    setTimeout(() => setPopup(""), 2000); // 2 sec me hide
  };

  // 🔹 Register
  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); setMsg("");
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      setMsg(`✅ Registration successful: ${userCred.user.email}`);
      showPopup("🎉 Registration Successful!");
      setEmail(""); setPassword("");
    } catch (err) {
      setError(`❌ ${err.message}`);
    }
  };

  // 🔹 Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(""); setMsg("");
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      setMsg(`✅ Login successful: ${userCred.user.email}`);
      showPopup("🚀 Login Successful!");
      setEmail(""); setPassword("");
    } catch (err) {
      setError(`❌ ${err.message}`);
    }
  };

  // 🔹 Google Login
  const handleGoogle = async () => {
    setError(""); setMsg("");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setMsg(`✅ Google login successful: ${result.user.displayName}`);
      showPopup("🌐 Google Login Successful!");
    } catch (err) {
      setError(`❌ ${err.message}`);
    }
  };

  // 🔹 Facebook Login
  const handleFacebook = async () => {
    setError(""); setMsg("");
    try {
      const result = await signInWithPopup(auth, facebookProvider);
      setMsg(`✅ Facebook login successful: ${result.user.displayName}`);
      showPopup("📘 Facebook Login Successful!");
    } catch (err) {
      setError("❌ You already have account with Google");
    }
  };

  // 🔹 Logout
  const handleLogout = async () => {
    await signOut(auth);
    showPopup("👋 Logged Out!");
  };

  // ==========================================================
  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-12 p-6 border rounded-xl bg-gray-50 shadow-lg relative">
        <h2 className="text-center text-2xl font-bold mb-6">🔑 Register / Login</h2>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        {msg && <p className="text-green-500 text-sm mb-2">{msg}</p>}

        <form>
          <input
            type="email"
            placeholder="📧 Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="🔒 Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={handleRegister}
            className="w-full p-3 mb-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
          >
            Register
          </button>
          <button
            onClick={handleLogin}
            className="w-full p-3 mb-3 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition"
          >
            Login
          </button>
        </form>

        <div className="text-center my-4">— OR CONTINUE WITH —</div>

        <button
          onClick={handleGoogle}
          className="w-full p-3 mb-3 bg-white border border-gray-300 rounded-lg font-bold hover:bg-gray-100 transition"
        >
          🌐 Continue with Google
        </button>
        <button
          onClick={handleFacebook}
          className="w-full p-3 bg-blue-700 text-white rounded-lg font-bold hover:bg-blue-800 transition"
        >
          📘 Continue with Facebook
        </button>

        {/* 🔹 Popup Animation */}
        {popup && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full shadow-lg animate-bounce">
            {popup}
          </div>
        )}
      </div>
    );
  }

  // ==========================================================
  return (
    <div className="font-sans relative">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-blue-600 text-white">
        <h2 className="text-xl font-bold">My Classical Website</h2>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block">
            Welcome {user.displayName || user.email}
          </span>
          {/* Profile Image Circle */}
          <img
            src={user.photoURL || "https://via.placeholder.com/40"}
            alt="profile"
            className="w-10 h-10 rounded-full border-2 border-white object-cover"
          />
          <button
            onClick={handleLogout}
            className="px-3 py-1 bg-red-500 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gray-100">
        <h1 className="text-3xl mb-4">🎉 Welcome to the Classical Website</h1>
        <p className="text-lg text-gray-600">You are successfully logged in!</p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 bg-blue-600 text-white mt-12">
        © 2025 My Classical Website
      </footer>

      {/* 🔹 Popup Animation */}
      {popup && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full shadow-lg animate-bounce">
          {popup}
        </div>
      )}
    </div>
  );
};
