import AuthFormComponent from "./AuthFormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function RegisterPage() {
  const auth = useAuthForm("register");
  return (
    <div>
      <h2>Account Registration</h2>
      <AuthFormComponent {...auth} currentPage="register" nextPage="login" />
    </div>
  );
}
