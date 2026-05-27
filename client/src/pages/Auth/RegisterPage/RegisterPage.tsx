/** @jsxImportSource @emotion/react */
import React from "react";
import { useNavigate } from "react-router-dom";
import { RegisterForm } from "../../../features/auth/register/RegisterForm";
import { registerPageStyles } from "./RegisterPage.styles";

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    // Redirect to dashboard after successful registration
    navigate("/dashboard");
  };

  const handleError = (error: string) => {
    console.error("Registration error:", error);
  };

  return (
    <div css={registerPageStyles} className="register-page">
      <div className="register-container">
        <RegisterForm onSuccess={handleSuccess} onError={handleError} />
      </div>
    </div>
  );
};

export default RegisterPage;
