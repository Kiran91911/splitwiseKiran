import { useForm } from "../../hooks/useForm.js";
import { Input } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";
import { useApp } from "../../context.jsx";

export function LoginForm() {
  const { login, loading, error: contextError } = useApp();

  const { values, handleSubmit, submitError, setValue, isSubmitting } = useForm(
    { email: "", password: "" },
    {
      onSubmit: async ({ email, password }) => {
        await login(email, password);
      },
      validate: (vals) => {
        const errs = {};
        if (!vals.email) errs.email = "Email is required";
        if (!vals.password) errs.password = "Password is required";
        return errs;
      },
    }
  );

  const combinedError = submitError || contextError;
  const isLoading = isSubmitting || loading;

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <h2>Login</h2>
      {combinedError && <p className="error">{combinedError}</p>}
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
        {isLoading ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}

