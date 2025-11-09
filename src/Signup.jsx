import React, { useState } from "react";

const ErrorMessage = ({ form, type }) => {
  if (form[type].error) {
    return <p className="error-msg">{form[type].error}</p>;
  }
  return null;
};
const Signup = () => {
  const initialState = {
    email: {
      value: "",
      error: "Invalid email format",
    },
    password: {
      value: "",
      error: "password must be at least 8 characters",
    },
    confirmPassword: {
      value: "",
      error: "Password do not match",
    },
  };
  const [form, setForm] = useState(initialState);

  const isValidEmail = (email) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  function handleInput(key, value) {
    let errorMsg = "";
    if (key === "email" && !isValidEmail(value)) {
      errorMsg = "Invalid email format";
    }
    if (key === "password" && value.length < 8) {
      errorMsg = "password must be at least 8 characters";
    }
    if (key === "confirmPassword" && form.password.value !== value) {
      errorMsg = "Password do not match";
    }

    setForm((prev) => ({
      ...prev,
      [key]: { ...prev[key], value, error: errorMsg },
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    let isValid = true;

    if (
      !form.email.value ||
      !form.password.value ||
      !form.confirmPassword.value ||
      form.email.error ||
      form.password.error ||
      form.confirmPassword.error
    ) {
      isValid = false;
    }

    if (!isValid) {
      alert("Can't submit the form");
      return;
    }
    alert("Form submitted successfully");
    setForm(initialState);
  }
  return (
    <form onSubmit={handleSubmit}>
      <div className={`${form.email.error || !form.email.value ? "input-error" : "input-success"}`}>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          placeholder="email"
          id="email"
          onChange={(e) => handleInput("email", e.target.value)}
          value={form.email.value}
        />
        <ErrorMessage form={form} type="email" />
      </div>
      <div
        className={`${form.password.error || !form.password.value  ? "input-error" : "input-success"}`}
      >
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          placeholder="password"
          id="password"
          onChange={(e) => handleInput("password", e.target.value)}
          value={form.password.value}
        />
        <ErrorMessage form={form} type="password" />
      </div>
      <div
        className={`${
          form.confirmPassword.error || !form.confirmPassword.value ? "input-error" : "input-success"
        }`}
      >
        <label htmlFor="confirmPassword">Confirm Password:</label>
        <input
          type="password"
          placeholder="confirmPassword"
          id="confirmPassword"
          onChange={(e) => handleInput("confirmPassword", e.target.value)}
          value={form.confirmPassword.value}
        />
        <ErrorMessage form={form} type="confirmPassword" />
      </div>
      <button type="submit">signup</button>
    </form>
  );
};

export default Signup;
