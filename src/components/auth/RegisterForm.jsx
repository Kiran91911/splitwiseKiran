import { useForm } from "../../hooks/useForm.js";
import { Input } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";
import { useApp } from "../../context.jsx";

export function RegisterForm() {
  const { register, loading, error: contextError } = useApp();

  const { values, handleSubmit, submitError, setValue, isSubmitting } = useForm(
    { username: "", email: "", password: "" },
    {
      onSubmit: async ({ username, email, password }) => {
        await register(username, email, password);
      },
      validate: (vals) => {
        const errs = {};
        if (!vals.username?.trim()) errs.username = "Username is required";
        if (!vals.email) errs.email = "Email is required";
        if (!vals.password || vals.password.length < 6)
          errs.password = "Password must be at least 6 characters";
        return errs;
      },
    }
  );

  const combinedError = submitError || contextError;
  const isLoading = isSubmitting || loading;

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <h2>Register</h2>
      {combinedError && <p className="error">{combinedError}</p>}
      <Input
        name="username"
        type="text"
        placeholder="Username"
        value={values.username}
        onChange={(e) => setValue("username", e.target.value)}
        required
      />
      <Input
        name="email"
        type="email"
        placeholder="Email"
        value={values.email}
        onChange={(e) => setValue("email", e.target.value)}
        required
      />
      <Input
        name="password"
        type="password"
        placeholder="Password"
        value={values.password}
        onChange={(e) => setValue("password", e.target.value)}
        required
      />
      <Button type="submit" variant="primary" loading={isLoading} fullWidth>
        {isLoading ? "Registering..." : "Register"}
      </Button>
    </form>
  );
}

