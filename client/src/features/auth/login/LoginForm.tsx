/** @jsxImportSource @emotion/react */
import React, { useState } from "react";
import { useAuth } from "../../../shared/hooks/useAuth";
import { AxiosError } from "axios";
import { loginFormStyles } from "./LoginForm.styles";

interface LoginFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
  redirectUrl?: string; // добавили для гибкости
  buttonText?: string; // можно изменить текст кнопки
}

interface ErrorResponse {
  message: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onError,
  redirectUrl = "/dashboard",
  buttonText = "Sign In",
}) => {
  const { login, isLoading } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await login(formData.email, formData.password);
      onSuccess?.();
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
    } catch (err: unknown) {
      const error = err as AxiosError<ErrorResponse>;
      const errorMessage =
        error.response?.data?.message || "Login failed. Please try again.";
      setErrors((prev) => ({ ...prev, general: errorMessage }));
      onError?.(errorMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit} css={loginFormStyles} className="login-form">
      <h2>Welcome Back</h2>
      <p>Please enter your details to sign in</p>

      {errors.general && (
        <div className="error-message" role="alert">
          {errors.general}
        </div>
      )}

      <div className="form-group">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          disabled={isLoading}
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <span id="email-error" className="error" role="alert">
            {errors.email}
          </span>
        )}
      </div>

      <div className="form-group">
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          disabled={isLoading}
          required
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
        />
        {errors.password && (
          <span id="password-error" className="error" role="alert">
            {errors.password}
          </span>
        )}
      </div>

      <button type="submit" disabled={isLoading} className="submit-button">
        {isLoading ? "Loading..." : buttonText}
      </button>

      <div className="form-footer">
        <a href="/forgot-password">Forgot password?</a>
        <a href="/register">Don't have an account? Sign up</a>
      </div>
    </form>
  );
};

export default LoginForm;
