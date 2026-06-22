"use client";

import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { loginSchema, type LoginInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plane } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginInput) {
    setLoading(true);
    const res = await signIn("credentials", { ...values, redirect: false });
    setLoading(false);
    if (res?.error) return toast.error("Invalid email or password");
    toast.success("Welcome back!");
    router.push(params.get("callbackUrl") ?? "/dashboard/traveler");
  }

  return (
    <div className="min-h-screen grid place-items-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8">
          <Link href="/" className="flex items-center justify-center gap-2 font-bold text-xl mb-6">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground"><Plane className="h-5 w-5" /></span>
            TravelSync
          </Link>
          <h1 className="text-2xl font-bold text-center">Welcome back</h1>
          <p className="text-muted-foreground text-center text-sm mt-1">Log in to manage your trips</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-6">
            <div>
              <Input placeholder="Email" type="email" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <Input placeholder="Password" type="password" {...register("password")} />
              {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
            </div>
            <Link href="/forgot-password" className="text-xs text-primary block text-right">Forgot password?</Link>
            <Button className="w-full" disabled={loading}>{loading ? "Signing in…" : "Login"}</Button>
          </form>
          <p className="text-center text-sm mt-5 text-muted-foreground">
            No account? <Link href="/register" className="text-primary font-medium">Register</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen grid place-items-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
