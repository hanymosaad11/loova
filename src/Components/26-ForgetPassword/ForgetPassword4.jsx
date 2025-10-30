import React from "react";
import "../26-ForgetPassword/forget-password.css";

const ForgetPassword4 = () => {
  return (
    <section className="forget-page forget-step4">
      <div className="forget-box">
        <img src="/img/logopass.svg" alt="Logo" className="forget-logo" />
        <img
          src="../../../public/img/upload.svg"
          alt="Logo"
          className="forget-logo"
        />

        <h2 className="forget-title success">Successfully</h2>
        <p className="forget-desc success-desc">
          Your password has been reset successfully
        </p>
      </div>
    </section>
  );
};

export default ForgetPassword4;
