import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";
import { FaRegEye, FaRegEyeSlash, FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import axios from "axios"; 
import { BiFullscreen } from "react-icons/bi";

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // Added for toggle
  const [ShowErors, setSHowErrors] = useState(false)
  const [isLoading, setIsLoading] = useState(false);
  const [showText, setShowText] = useState(false)
  const [Passmeet, setPassmeet]= useState({
    containUpper:false,
    containLower:false,
    containNumb:false,
    containChar:false
  })

  const [userInfo, setUserInfo] = useState({
    fullName: "",
    emailAddress: "",
    password: "",
    confirmPassword: "" 
  });
  const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const [UsernameErrorMsg, setUsernameErrorMsg] = useState({err: false, name: "", msg: ""});
  const [EmailerrorMsg, setEmailErrorMsg] = useState({err: false, name: "", msg: ""});
  const [PassworderrorMsg, setPasswordErrorMsg] = useState({err: false, name: "", msg: ""});
  const [ConfirmPassworderrorMsg, setConfirmPasswordErrorMsg] = useState({err: false, name: "", msg: ""}); // Added for error tracking
  const [passwordStrength, setPAsswordStrength] = useState({
    err: false,
    strength:""
  })
const strengths = {
  weak: /^.{0,7}$/,
  good: /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/,
  strong: /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&()_+\-=[\]{};':"\\|,.<>/?]).{10,}$/,
};
  const HoldUserName = (e) => {
    const NewName = e.target.value;
    setUserInfo({ ...userInfo, fullName: NewName });
    if (NewName.trim() === "") {
      setUsernameErrorMsg({ err: true, name: "fullName", msg: "Full name is required" });
    } else {
      setUsernameErrorMsg({ err: false, name: "", msg: "" });
    }
  };

  const HoldEmail = (e) => {
    const NewEmail = e.target.value;
    setUserInfo({ ...userInfo, emailAddress: NewEmail });
    if (NewEmail.trim() === "") {
      setEmailErrorMsg({ err: true, name: "emailAddress", msg: "You must add an email" });
    } else if (!EmailRegex.test(NewEmail)) {
      setEmailErrorMsg({ err: true, name: "emailAddress", msg: "Please enter a valid Email" });
    } else {
      setEmailErrorMsg({ err: false, name: "", msg: "" });
    }
  };
const HoldPassWord = (e) => {
  const NewPass = e.target.value;
  setUserInfo({ ...userInfo, password: NewPass });

 
  setPassmeet({
    length: NewPass.length >= 8,
    upper: /[A-Z]/.test(NewPass),
    lower: /[a-z]/.test(NewPass),
    number: /\d/.test(NewPass),
    special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(NewPass),
  });


  if (NewPass.trim() === "") {
    setPAsswordStrength({ err: true, strength: "", msg: "You must add a password" });
  } else if (strengths.strong.test(NewPass)) {
    setPAsswordStrength({ err: true, strength: "Strong" });
  } else if (strengths.good.test(NewPass)) {
    setPAsswordStrength({ err: true, strength: "Good" });
  } else {
    setPAsswordStrength({ err: true, strength: "Weak" });
  }
};

const HoldConfirmPassword = (e) => {
  const NewConfirmPass = e.target.value;
  setUserInfo({ ...userInfo, confirmPassword: NewConfirmPass });

  if (NewConfirmPass.trim() === "") {
    setConfirmPasswordErrorMsg({ err: true, name: "confirmPassword", msg: "Please confirm your password" });
  } else if (NewConfirmPass !== userInfo.password) {
    setConfirmPasswordErrorMsg({ err: true, name: "confirmPassword", msg: "Passwords do not match" });
  } else {
    setConfirmPasswordErrorMsg({ err: false, name: "", msg: "" });
  }
};
const BaseURL = import.meta.env.VITE_BASE_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();


    if(
      !UsernameErrorMsg.err &&
      !EmailerrorMsg.err &&
      !ConfirmPassworderrorMsg.err &&
      userInfo.fullName &&
      userInfo.emailAddress &&
      userInfo.password &&
      userInfo.confirmPassword
    ) {
      try {
        setIsLoading(true);
        const response = await axios.post(`${BaseURL}/user/register`, userInfo);
        console.log("this is the url", response);
        alert("Signup successful! You can now log in.");

        setUserInfo({
          fullName: "",
          emailAddress: "",
          password: "",
          confirmPassword: "",
        });
        setIsLoading(false);
      } catch (error) {
        console.log(error.response?.data || error.message);
        setIsLoading(false);
      }
    } else {
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className="login_container">
      <div className="login_card">
        <div className="login_header">
          <h1>Create Account</h1>
          <p>Join us today</p>
        </div>
  
        <form className="login_form" onSubmit={handleSubmit}>
          <div className="form_group">
            <label htmlFor="fullName">Full Name</label>
            <div className="input_wrapper">
              <FaUser className="input_icon" />
              <input type="text" placeholder="Enter your full name" value={userInfo.fullName} onChange={HoldUserName} />
            </div>
            <span style={{color: "red", fontFamily: "fantasy"}}>
              {UsernameErrorMsg.msg && UsernameErrorMsg.name === 'fullName' ? UsernameErrorMsg.msg : ''}
            </span>
          </div>
          <div className="form_group">
            <label htmlFor="email">Email Address</label>
            <div className="input_wrapper">
              <FaEnvelope className="input_icon" />
              <input type="email" placeholder="Enter your email" value={userInfo.emailAddress} onChange={HoldEmail} />
            </div>
            <span style={{color: "red", fontFamily: "fantasy"}}>
              {EmailerrorMsg.msg && EmailerrorMsg.name === 'emailAddress' ? EmailerrorMsg.msg : ''}
            </span>
          </div>
          <div className="form_group">
            <label htmlFor="password">Password</label>
            <div className="input_wrapper password_wrapper">
              <FaLock className="input_icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={userInfo.password}
                onChange={HoldPassWord}
                onFocus={() => setShowText(true)}
                onBlur={() => setShowText(false)}
              />
              <button type="button" className="toggle_password" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
            {/* {
  passwordStrength.err && (
    <p
      style={{
        color:
          passwordStrength.strength === "Weak"
            ? "red"
            : passwordStrength.strength === "Good"
            ? "orange"
            : "green",
        marginTop: "5px",
        fontWeight: "bold"
         
      }}
    >
      {passwordStrength.strength}
    </p>
  )
} */}
            {/* {
             passwordStrength.err && (
              <div 
              style={{height:"10px",
                width:`${passwordStrength.strength === "Weak" ? "30%" : passwordStrength.strength === "Good" ? "60%" : passwordStrength.strength === "Strong" ? "100%" : "0%"}`,
                backgroundColor:`${passwordStrength.strength === "Weak" ? "red" : passwordStrength.strength === "Good" ? "orange" : passwordStrength.strength === "Strong" ? "green" : ""}`,
                marginTop:"5px",
                borderRadius:"5px"  
              }}
              />
             )
            } */}
            {/* <span style={{color: "red", fontFamily: 'fantasy'}}>
              {PassworderrorMsg.msg && PassworderrorMsg.name === "password" ? PassworderrorMsg.msg : ''}
            </span> */}
                          {showText && (
                  <div style={{ display: "grid", gap: "5px", marginTop: "10px" }}>
                    <p style={{ color: Passmeet.length ? "green" : "red", margin: 0 }}>
                      {Passmeet.length ? "✔" : "●"} Must have 8+ characters
                    </p>
                    <p style={{ color: Passmeet.upper ? "green" : "red", margin: 0 }}>
                      {Passmeet.upper ? "✔" : "●"} Must contain uppercase
                    </p>
                    <p style={{ color: Passmeet.lower ? "green" : "red", margin: 0 }}>
                      {Passmeet.lower ? "✔" : "●"} Must contain lowercase
                    </p>
                    <p style={{ color: Passmeet.number ? "green" : "red", margin: 0 }}>
                      {Passmeet.number ? "✔" : "●"} Must contain numbers
                    </p>
                    <p style={{ color: Passmeet.special ? "green" : "red", margin: 0 }}>
                      {Passmeet.special ? "✔" : "●"} Add special characters
                    </p>
                  </div>
                )}
          </div>

      
          <div className="form_group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="input_wrapper password_wrapper">
              <FaLock className="input_icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={userInfo.confirmPassword}
                onChange={HoldConfirmPassword}
              />
              <button type="button" className="toggle_password" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
              </button>
            </div>
            <span style={{color: "red", fontFamily: "fantasy"}}>
              {ConfirmPassworderrorMsg.msg && ConfirmPassworderrorMsg.name === 'confirmPassword' ? ConfirmPassworderrorMsg.msg : ''}
            </span>
          </div>

          <button type="submit" className="login_btn" disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
        <div className="signup_link">
          <p>
            Already have an account? <Link to="/">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  ); 
};

export default SignupPage;