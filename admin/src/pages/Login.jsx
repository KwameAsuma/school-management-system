import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import toast from "react-hot-toast";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      navigate("/dashboard");
      toast.success("Login successful");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || error.message || "Login failed";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen min-h-[100dvh] bg-[var(--color-bg)] px-4 py-6">
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6 sm:p-8 w-full max-w-[28rem]">
        <h1 className="font-display text-[22px] font-bold text-center text-[var(--color-text)] mb-2">
          {import.meta.env.VITE_APP_NAME}
        </h1>
        <p className="font-body text-center text-sm text-[var(--color-text-muted)] mb-6">
          School Management System
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="admin@school.com"
            {...register("email")}
            error={errors.email?.message}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••"
            {...register("password")}
            error={errors.password?.message}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            loading={isSubmitting}
            className="w-full min-h-[2.75rem]"
          >
            Login
          </Button>
        </form>

        <p className="font-body text-center text-[11px] text-[var(--color-text-muted)] mt-4">
          Demo: admin@school.com / Admin@1234
        </p>
      </div>
    </div>
  );
}
