import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link } from "react-router-dom";
import { useLogin } from "../../hooks/useAuth";
import TextField from "../../components/common/TextField";
import Button from "../../components/common/Button";

const schema = yup.object({
  email: yup.string().email("Enter a valid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const login = useLogin();

  const onSubmit = (data) => login.mutate(data);

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-6">
      <div className="w-full max-w-sm">
        <h1 className="mb-1 text-2xl text-primary-dark">Welcome back</h1>
        <p className="mb-8 text-sm text-ink/60">Track your CE credits with confidence.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TextField
            label="Email"
            type="email"
            {...register("email")}
            error={errors.email?.message}
          />
          <TextField
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
          />

          {login.isError && (
            <p className="text-sm text-danger">
              {login.error?.response?.data?.error?.message || "Login failed"}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={login.isPending}>
            {login.isPending ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/60">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="font-medium text-primary-dark">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}