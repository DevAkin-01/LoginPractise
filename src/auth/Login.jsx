import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";
import { FaRegEye, FaRegEyeSlash, FaUser, FaLock } from "react-icons/fa";
import axios from "axios";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [userInfo, setUserInfo] = useState({
    emailAddress: "",
    password: ""
  });

  const BaseURL = import.meta.env.VITE_BASE_URL;

  const EmailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const [EmailerrorMsg, setEmailErrorMsg] = useState({
    err: false,
    name: "",
    msg: ""
  });

  const [PassworderrorMsg, setPasswordErrorMsg] = useState({
    err: false,
    name: "",
    msg: ""
  });

  const HoldEmail = (e) => {
    const NewEmail = e.target.value;

    setUserInfo({
      ...userInfo,
      emailAddress: NewEmail
    });

    if (NewEmail.trim() === "") {
      setEmailErrorMsg({
        err: true,
        name: "emailAddress",
        msg: "Email is required"
      });

    } else if (!EmailRegex.test(NewEmail)) {
      setEmailErrorMsg({
        err: true,
        name: "emailAddress",
        msg: "Please enter a valid email"
      });

    } else {
      setEmailErrorMsg({
        err: false,
        name: "",
        msg: ""
      });
    }
  };

  const HoldPassword = (e) => {
    const NewPassword = e.target.value;

    setUserInfo({
      ...userInfo,
      password: NewPassword
    }); 

    if (NewPassword.trim() === "") {
      setPasswordErrorMsg({
        err: true,
        name: "password",
        msg: "Password is required"
      });

    } else {
      setPasswordErrorMsg({
        err: false,
        name: "",
        msg: ""
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !EmailerrorMsg.err &&
      !PassworderrorMsg.err &&
      userInfo.emailAddress &&
      userInfo.password
    ) {
      try {
        setIsLoading(true);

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
        console.log(error.response?.data || error.message);

        alert(error.response?.data?.message || "Login failed");

        setIsLoading(false);
      }

    } else {
      alert("Please fill all fields correctly");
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

          <div className="form_group">
            <label>Email Address</label>

            <div className="input_wrapper">
              <FaUser className="input_icon" />

              <input
                type="email"
                name="emailAddress"
                placeholder="Enter your email"
                value={userInfo.emailAddress}
                onChange={HoldEmail}
              />
            </div>

            <span style={{ color: "red", fontFamily: "fantasy" }}>
              {EmailerrorMsg.msg &&
              EmailerrorMsg.name === "emailAddress"
                ? EmailerrorMsg.msg
                : ""}
            </span>
          </div>

          <div className="form_group">
            <label>Password</label>

            <div className="input_wrapper password_wrapper">
              <FaLock className="input_icon" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={userInfo.password}
                placeholder="Enter your password"
                onChange={HoldPassword}
              />

              <button
                type="button"
                className="toggle_password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>

            <span style={{ color: "red", fontFamily: "fantasy" }}>
              {PassworderrorMsg.msg &&
              PassworderrorMsg.name === "password"
                ? PassworderrorMsg.msg
                : ""}
            </span>
          </div>

          <button
            type="submit"
            className="login_btn"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="signup_link">
          <p>
            Don't have an account?
            <Link to="/signup"> Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;