import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";

const schema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (user) navigate("/home");
  }, [user, navigate]);

  const onSubmit = async (data) => {
    try {
      const res = await login(data.email, data.password);
      if (res.user.role === "admin") {
        toast.error("This portal is for parents only");
        await fetch(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {
          method: "POST",
          credentials: "include",
        });
        return;
      }
      toast.success("Login successful");
      navigate("/home");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen min-h-[100dvh] bg-[var(--color-bg)] px-4 py-6">
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6 sm:p-8 w-full max-w-[28rem]">
        <h1 className="font-display text-[22px] font-bold text-center text-[var(--color-text)] mb-2">
          {import.meta.env.VITE_APP_NAME}
        </h1>
        <p className="font-body text-center text-sm text-[var(--color-text-muted)] mb-6">Parent Portal</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="parent@school.com"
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
          Demo: parent@school.com / Parent@1234
        </p>
      </div>
    </div>
  );
}
