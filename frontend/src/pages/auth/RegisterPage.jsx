import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Link } from "react-router-dom";
import { useRegister } from "../../hooks/useAuth";
import TextField from "../../components/common/TextField";
import Button from "../../components/common/Button";

const schema = yup.object({
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("Last name is required"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  password: yup.string().min(8, "At least 8 characters").required("Password is required"),
});

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });
  const registerUser = useRegister();

  const onSubmit = (data) => registerUser.mutate(data);

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-6">
      <div className="w-full max-w-sm">
        <h1 className="mb-1 text-2xl text-primary-dark">Create your account</h1>
        <p className="mb-8 text-sm text-ink/60">
          Free tier includes reminders for one active license.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <TextField label="First name" {...register("first_name")} error={errors.first_name?.message} />
            <TextField label="Last name" {...register("last_name")} error={errors.last_name?.message} />
          </div>
          <TextField label="Email" type="email" {...register("email")} error={errors.email?.message} />
          <TextField
            label="Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
          />

          {registerUser.isError && (
            <p className="text-sm text-danger">
              {registerUser.error?.response?.data?.error?.message || "Registration failed"}
            </p>
          )}

          <Button type="submit" className="w-full" disabled={registerUser.isPending}>
            {registerUser.isPending ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/60">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary-dark">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}