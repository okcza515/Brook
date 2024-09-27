// import axios from "axios";
import { useState } from "react";
import "./../styles/loginPage.css";

const LoginPage = () => {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const submitForm = () => {
    let rootURL = "hhtp://localhost:5000/";
    // axios.post(`${rootURL}login`, {
    //   userName: form.username,
    //   password: form.password,
    // // });
    console.log(`${rootURL}login`, {
      userName: form.username,
      password: form.password,
    });
  };

  return (
    <div className="screen">
      <div className="container">
        <h1 className="header">Login</h1>
        <div className="form-container">
          <div className="form" autoComplete="off">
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
            /><i class="fa-solid fa-eye"></i>
            <button
              
              onClick={() => submitForm()}
            >
              Login
            </button>
          </div>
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
