import React from "react";
import profilePic from "./images/profile.jpg.JPG";
import "./App.css";

function App() {
  const name = "Muhammad Siraj";
  const description = "React beginner and web development enthusiast.";

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card-box">
        <h2>{name}</h2>
        <p>{description}</p>

        <h4>Internal Image</h4>
        <img src={profilePic} alt="Profile" width="150" />

        <h4>External Image</h4>
        <img
          src="https://picsum.photos/150"
          alt="External"
          width="150"
        />
      </div>
    </div>
  );
}

export default App;