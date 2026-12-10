import FormComponent from "./FormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return (
    <div>
      <h2>User Login Page</h2>
      <FormComponent {...auth} currentPage="login" nextPage="register" />
    </div>
  );
}
