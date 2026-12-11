import { useState } from "react"; import "./App.css";

function App() { const [email, setEmail] = useState(""); const [password, setPassword] = useState("");

const handleLogin = async (e) => { e.preventDefault();

try {
  const response = await fetch(
    "http://localhost:5000/api/auth/login",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    }
  );

  const data = await response.json();

  if (response.ok) {
    alert("Login successful!");
    localStorage.setItem("token", data.token);
  } else {
    alert(data.message || "Login failed");
  }
} catch (error) {
  alert("Cannot connect to backend");
}


};

return ( <div className="login-page"> <div className="login-card"> <h1>Welcome Back!</h1> <p>Review Management System</p>

    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>

    <p className="footer-text">
      Manage your reviews easily!
    </p>
  </div>
</div>


); }

export default App;