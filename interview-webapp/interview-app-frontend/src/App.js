import { useState, useEffect } from "react";
import "./App.css";
import Login from "./Login";
import Products from "./Products";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div className="container">
      {!isLoggedIn ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h2>Dashboard</h2>
            <button
              onClick={handleLogout}
              style={{
                width: "100px",
                backgroundColor: "red",
              }}
            >
              Logout
            </button>
          </div>
          <hr />
          <Products />
        </>
      )}
    </div>
  );
}

export default App;