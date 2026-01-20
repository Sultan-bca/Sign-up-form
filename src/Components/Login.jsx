import React, { useState } from "react";
import person from "../assets/person.png";
import emailIcon from "../assets/email.png";
import passwordIcon from "../assets/password.png"; // original lock icon
import unlockIcon from "../assets/unlock.png";
import "./Login.css";

const Login = () => {
  const [action, setAction] = useState("Sign up");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  /* ---------- Handle input + real-time validation ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value });

    setErrors((prev) => {
      const newErrors = { ...prev };

      if (name === "name" && value.trim().length >= 3) {
        delete newErrors.name;
      }

      if (name === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) delete newErrors.email;
      }

      if (name === "password") {
        const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
        if (value.length >= 8 && specialCharRegex.test(value)) {
          delete newErrors.password;
        }
        checkPasswordStrength(value);
      }

      return newErrors;
    });
  };

  /* ---------- Password strength ---------- */
  const checkPasswordStrength = (value) => {
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

    if (value.length < 8) {
      setPasswordStrength("Weak password ❌");
    } else if (specialCharRegex.test(value)) {
      setPasswordStrength("Strong password ✅");
    } else {
      setPasswordStrength("Add one special character ⚠️");
    }
  };

  /* ---------- Validation on submit ---------- */
  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

    if (action === "Sign up" && formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    } else if (!specialCharRegex.test(formData.password)) {
      newErrors.password = "Password must contain a special character";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ---------- Submit ---------- */
  const handleSubmit = (type) => {
    setAction(type);
    setSuccessMsg("");

    if (validate()) {
      setSuccessMsg(
        type === "Sign up"
          ? "🎉 Successfully signed up!"
          : "🙏 Thanks for visiting!"
      );

      setTimeout(() => setSuccessMsg(""), 2000);

      setFormData({ name: "", email: "", password: "" });
      setErrors({});
      setPasswordStrength("");
      setShowPassword(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>

      <div className="inputs">
        {/* Name (Sign up only) */}
        {action === "Sign up" && (
          <>
            <div className="input">
              <img src={person} alt="user" />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            {errors.name && <p className="error">{errors.name}</p>}
          </>
        )}

        {/* Email */}
        <div className="input">
          <img src={emailIcon} alt="email" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        {errors.email && <p className="error">{errors.email}</p>}

        {/* Password (layout unchanged, LEFT ICON clickable) */}
        <div className="input">
          <img
            src={showPassword ? unlockIcon : passwordIcon}
            alt="password"
            style={{ cursor: "pointer" }}
            onClick={() => setShowPassword(!showPassword)}
          />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {passwordStrength && (
          <p
            className={`password-strength ${
              passwordStrength.includes("Strong") ? "strong" : "weak"
            }`}
          >
            {passwordStrength}
          </p>
        )}

        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      {successMsg && <p className="success">{successMsg}</p>}

      <div className="submit-container">
        <button
          className={action === "Sign up" ? "submit" : "submit grey"}
          onClick={() => handleSubmit("Sign up")}
        >
          Sign Up
        </button>

        <button
          className={action === "Login" ? "submit" : "submit grey"}
          onClick={() => handleSubmit("Login")}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
