import AuthFormComponent from "./AuthFormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function RegisterPage() {
  const auth = useAuthForm("register");
  return (
    <div className="AuthPage">
      <main>
        <div className="AuthContainer">
          <h2>Account Registration</h2>
          <AuthFormComponent {...auth} currentPage="register" nextPage="login" />
        </div>
      </main>
    </div>
  );
}
