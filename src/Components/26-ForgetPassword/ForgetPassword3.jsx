import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../26-ForgetPassword/forget-password.css";
import { useNavigate } from "react-router-dom"; // ← أضف السطر ده

const ForgetPassword3 = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
 const navigate = useNavigate(); // ← استخدمها هنا

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!password || !confirm) {
      alert("Please fill in both fields");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    // ✅ بعد ما يتحقق كل شيء، ننتقل للصفحة الرابعة
    navigate("/forgetpassword4");
  };

  return (
    <section className="forget-page forget-step3">
      <div className="forget-box">
        <img src="/img/logopass.svg" alt="Logo" className="forget-logo" />
        <h2 className="forget-title">New Password</h2>
        <p className="forget-desc">
          Set the new password for your account so you can login and access all features.
        </p>

        <form className="forget-form" onSubmit={handleSubmit}>
          {/* Password Field */}
          <div className="input-group password-group">
            <label htmlFor="new-password" className="forget-label">
              Enter new password
            </label>
            <div className="password-wrapper">
              <input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="********"
                className="forget-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className={`toggle-password ${showPassword ? "active" : ""}`}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          {/* Confirm Password Field */}
          <div className="input-group password-group">
            <label htmlFor="confirm-password" className="forget-label">
              Confirm password
            </label>
            <div className="password-wrapper">
              <input
                id="confirm-password"
                type={showConfirm ? "text" : "password"}
                placeholder="47Password"
                className="forget-input"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
              <span
                className={`toggle-password ${showConfirm ? "active" : ""}`}
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>

          <button type="submit" className="forget-btn">
            UPDATE PASSWORD
          </button>
        </form>
      </div>
    </section>
  );
};

export default ForgetPassword3;
