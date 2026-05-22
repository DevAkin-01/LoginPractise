import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";
import { FaRegEye, FaRegEyeSlash, FaUser, FaLock } from "react-icons/fa";
import axios from "axios";
import { MdMarkEmailRead } from "react-icons/md";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [userInfo, setUserInfo] = useState({
    emailAddress: "",
    password: ""
  });
  console.log("USER INFO:", userInfo);

  const BaseURL = import.meta.env.VITE_BASE_URL;

  const handleChange = (e) => {
    setUserInfo({
      ...userInfo,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!userInfo.emailAddress || !userInfo.password) {
    alert("Email and password are required");
    return;
  }

  setIsLoading(true);

  try {
    const response = await axios.post(
      `${BaseURL}/user/login`,
      userInfo
    );

    console.log("Login success:", response.data);

    alert("Login successful");

    setUserInfo({
      emailAddress: "",
      password: ""
    });

    setIsLoading(false);

  } catch (error) {
    alert(error.response?.data?.message || "Login failed");

    setIsLoading(false);
  }
};

  return (
    <div className="login_container">
      <div className="login_card">
        <div className="login_header">
          <h1>Bank Login</h1>
          <p>Secure access to your account</p>
        </div>

        <form className="login_form" onSubmit={handleSubmit}>
          
          {/* EMAIL */}
          <div className="form_group">
            <label>Email Address</label>
            <div className="input_wrapper">
              <FaUser className="input_icon" />
              <input
                type="email"
                name="emailAddress"
                placeholder="Enter your email"
                value={userInfo.emailAddress}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="form_group">
            <label>Password</label>
            <div className="input_wrapper password_wrapper">
              <FaLock className="input_icon" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={userInfo.password}
                placeholder="Enter your password"
                onChange={handleChange}
              />

              <button
                type="button"
                className="toggle_password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
          </div>

          <button type="submit" className="login_btn" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="signup_link">
          <p>
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
