import React from "react";
import { useNavigate } from "react-router-dom";

function Welcome() {
  const username = localStorage.getItem("username");

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div className="container">
      <h1>Welcome {username}</h1>

      <p>You have successfully logged in.</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Welcome;