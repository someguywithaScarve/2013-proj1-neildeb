import useAuthForm from "../hooks/useAuthForm";
import AuthFormComponent from "./AuthFormComponent";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return (
    <div className="AuthPage">
      <main>
        <div className="AuthContainer">
          <h2>User Login Page</h2>
          <AuthFormComponent {...auth} currentPage="login" nextPage="register" />
        </div>
      </main>
    </div>
  );
}
