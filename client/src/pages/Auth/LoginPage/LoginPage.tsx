/** @jsxImportSource @emotion/react */
import React from "react";
import { useNavigate } from "react-router-dom";
import { LoginForm } from "../../../features/auth/login";
import { loginPageStyles } from "./LoginPage.styles";

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/dashboard");
  };

  const handleError = (error: string) => {
    console.error("Login error:", error);
  };

  return (
    <div css={loginPageStyles} className="login-page">
      <div className="login-container">
        <LoginForm onSuccess={handleSuccess} onError={handleError} />
      </div>
    </div>
  );
};

export default LoginPage;
