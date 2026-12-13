import useAuthForm from "../hooks/useAuthForm";
import AuthFormComponent from "./AuthFormComponent";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return (
    <div>
      <h2>User Login Page</h2>
      <AuthFormComponent {...auth} currentPage="login" nextPage="register" />
    </div>
  );
}
