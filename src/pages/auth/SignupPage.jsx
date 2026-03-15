import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "../../hooks/useAuth";

import AuthLayout from "../../components/auth/AuthLayout";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

// ─── Validation Schema ─────────────────────────────────────────────────────────
const signupSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is required")
      .min(2, "Name must be at least 2 characters"),

    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),

    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),

    confirmPassword: z.string(),
    termsAccepted: z.literal(true, {
      errorMap: () => ({
        message: "You must agree to the Terms of Service and Privacy Policy",
      }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// ─── Component ─────────────────────────────────────────────────────────────────
function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await signup(data.name, data.email, data.password);
      if (result.success) {
        navigate("/login", { replace: true });
      }
    } catch (error) {
      console.error("Signup error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="glass-card p-8">
        <p className="text-slate-500 text-sm mb-6 text-center">
          Join thousands of freelancers managing their work on Freela
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name Field */}
          <Input
            id="name"
            label="Full Name"
            type="text"
            placeholder="John Doe"
            error={errors.name?.message}
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5.121 17.804A6 6 0 1118.879 17.804M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            }
            {...register("name")}
          />
          {/* Email Field */}
          <Input
            id="email"
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            }
            {...register("email")}
          />

          {/* Password Field */}
          <div className="space-y-1.5">
            <Input
              id="password"
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              error={errors.password?.message}
              leftIcon={
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              }
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="focus:outline-none hover:text-brand-400 transition-colors"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  )}
                </button>
              }
              {...register("password", {
                onChange: (e) => setPassword(e.target.value),
              })}
            />
            {/* Password strength indicator */}
            <div className="flex gap-1.5 h-1 mt-0.5">
              {[1, 2, 3, 4].map((step) => {
                const strength = {
                  length: password.length >= 8,
                  uppercase: /[A-Z]/.test(password),
                  lowercase: /[a-z]/.test(password),
                  number: /[0-9]/.test(password),
                };
                const isMet =
                  Object.values(strength).filter(Boolean).length >= step;
                return (
                  <div
                    key={step}
                    className={`flex-1 rounded-full transition-all duration-300 ${
                      isMet ? "bg-brand-500" : "bg-slate-700"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Confirm Password Field */}
          <Input
            id="confirmPassword"
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            placeholder="Repeat your password"
            error={errors.confirmPassword?.message}
            leftIcon={
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            }
            {...register("confirmPassword")}
          />

          {/* Terms checkbox */}
          <div className="flex gap-3 cursor-pointer group">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border border-slate-600 text-brand-500 focus:ring-brand-500 focus:border-brand-500"
              {...register("termsAccepted")}
            />
            <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
              I agree to the{" "}
              <a
                href="#"
                className="text-brand-400 hover:text-brand-300 underline"
              >
                Terms of Service
              </a>{" "}
              and{" "}
              <a
                href="#"
                className="text-brand-400 hover:text-brand-300 underline"
              >
                Privacy Policy
              </a>
            </span>
          </div>
          {errors.termsAccepted && (
            <p className="text-red-500 text-xs">{errors.termsAccepted.message}</p>
          )}

          {/* Submit Button */}
          <Button type="submit" loading={isLoading} disabled={isLoading}>
            Create Account
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[rgba(99,102,241,0.15)]" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-2 bg-[#0f0f1a] text-slate-500">
              Already have an account
            </span>
          </div>
        </div>

        {/* Sign In Link */}
        <div className="text-center">
          <p className="text-slate-400 text-sm">
            Sign in instead?{" "}
            <a
              href="/login"
              className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
            >
              Sign In
            </a>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}

export default SignupPage;
