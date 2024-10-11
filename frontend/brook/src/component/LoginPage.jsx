import React, { useState } from "react";
import "./../styles/loginPage.css";

// import axios from 'axios';

const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  function submitForm() {
    let rootURL = "http://localhost:5000/";
    // axios.post(`${rootURL}login`, {"userName": "xyz"});
    //console.log(`${rootURL}login`, {"userName": "xyz"});
    const formData = new FormData();
    fetch(`${rootURL}login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: "testRegister",
        password: "1234",
        //email: "testRegis@gmail.com"
      }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Success:", data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }

  return (
    <div className="screen">
      <div className="container">
        <h1 className="header">Login</h1>
        <div className="form-container">
          <form action="" name="loginForm" className="form" autoComplete="off">
            <label htmlFor="username">Username</label>
            <input
              name="username"
              placeholder="username"
              type="text"
              value={form.username}
              onChange={handleFormChange}
              autoComplete="new-username"
            />
            <label htmlFor="password">Password</label>
            <input
              name="password"
              placeholder="password"
              type="password"
              value={form.password}
              onChange={handleFormChange}
              autoComplete="new-password"
            />
            <button onClick={submitForm()}>Login</button>
          </form>
          <div className="footer">
            Don't have an account yet? |{" "}
            <a href="#" className="extra-link">
              Register now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
