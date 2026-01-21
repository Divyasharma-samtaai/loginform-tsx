import React, { useState } from "react";
import "./Login.css";

interface Errors {
  username?: string;
  password?: string;
}

const LoginPrac = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<Errors>({});
  const [formErrors, setFormErrors] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Errors = {};

    if (!username.trim()) {
      newErrors.username = "Username is required";
    }
    if (!password.trim()) {
      newErrors.password = "password is required";
    } else if (password.length < 6) {
      newErrors.password = "password should be atLeast 6 characters";
    }
    if (!username.trim() && !password.trim()) {
      setFormErrors("Both fields are required");
    } else {
      setFormErrors("");
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    alert("Login Successful");

    setErrors({});
    setFormErrors("");
    setPassword("");
    setUsername("");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login Form</h2>

        {formErrors && <p className="form-error">{formErrors}</p>}

        <label htmlFor="username" className="login-label">
          username
        </label>
        <input
          type="text"
          id="username"
          placeholder="enter username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setErrors((prev) => ({ ...prev, username: undefined }));
            setFormErrors("");
          }}
          className={errors.username ? "error-input" : ""}
        />

        {errors.username && <p className="error-text">{errors.username}</p>}

        <label htmlFor="password" className="login-label">
          Password
        </label>

        <input
          type="password"
          id="password"
          placeholder="enter password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, password: undefined }));
            setFormErrors("");
          }}
          className={errors.password ? "error-input" : ""}
        />

        {errors.password && <p className="error-text">{errors.password}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default LoginPrac;
