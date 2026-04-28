import { useState } from "react";
import { LoginForm } from "./LoginForm.jsx";
import { RegisterForm } from "./RegisterForm.jsx";

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-screen">
      <div className="auth-box">
        <h1>SplitBill</h1>
        <p>Split expenses with friends easily</p>
        {isLogin ? <LoginForm /> : <RegisterForm />}
        <div className="auth-toggle">
          {isLogin ? (
            <p>
              Don&apos;t have an account?{" "}
              <button className="link" onClick={() => setIsLogin(false)}>
                Register
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button className="link" onClick={() => setIsLogin(true)}>
                Login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

