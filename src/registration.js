import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "./firebase";   // ✅ firebase.js मधून import
import { ref, push } from "firebase/database"; // ✅ realtime database methods

function Registration() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim()) {
      setError("❌ Username cannot be empty!");
      return;
    }
    if (!email.includes("@")) {
      setError("❌ Enter valid email!");
      return;
    }
    const passwordRegex = /^(?=.*[0-9]).{8,}$/;
    if (!passwordRegex.test(password)) {
      setError("❌ Password must be 8 chars + 1 number!");
      return;
    }

    try {
      await push(ref(db, "details"), {
        username: username,
        email: email,
        password: password, // ⚠️ plain-text password ठेवू नकोस production मध्ये
      });

      setSuccess("✅ Registered Successfully! (Saved to Realtime DB)");
      setError("");
      setUsername("");
      setEmail("");
      setPassword("");

      navigate("/login");
    } catch (err) {
      setError("❌ Error while saving user!");
      console.error(err.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "rgba(53, 160, 209, 1)", // 👈 LavenderBlush background
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          width: "320px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#4B0082" }}>Registration Form</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            background: "#fdfdfd",
          }}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            background: "#fdfdfd",
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            margin: "10px 0",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            background: "#fdfdfd",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#FF69B4", // HotPink button (contrast)
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Registration;
