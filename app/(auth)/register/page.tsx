"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plane } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "traveler" },
  });

  async function onSubmit(values: RegisterInput) {
    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const json = await res.json();
    if (!res.ok) {
      setLoading(false);
      return toast.error(json.message ?? "Registration failed");
    }
    await signIn("credentials", { email: values.email, password: values.password, redirect: false });
    toast.success("Account created!");
    router.push("/dashboard/traveler");
  }

  return (
    <div className="min-h-screen grid place-items-center bg-muted/30 px-4 py-10">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8">
          <Link href="/" className="flex items-center justify-center gap-2 font-bold text-xl mb-6">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground"><Plane className="h-5 w-5" /></span>
            TravelSync
          </Link>
          <h1 className="text-2xl font-bold text-center">Create your account</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 mt-6">
            <Field err={errors.fullName?.message}><Input placeholder="Full name" {...register("fullName")} /></Field>
            <Field err={errors.email?.message}><Input placeholder="Email" type="email" {...register("email")} /></Field>
            <Field err={errors.phone?.message}><Input placeholder="Phone number" {...register("phone")} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field err={errors.country?.message}><Input placeholder="Country" {...register("country")} /></Field>
              <Field err={errors.city?.message}><Input placeholder="City" {...register("city")} /></Field>
            </div>
            <Field err={errors.password?.message}><Input placeholder="Password" type="password" {...register("password")} /></Field>
            <select {...register("role")} className="w-full rounded-lg border bg-background px-3 py-2 text-sm">
              <option value="traveler">I&apos;m a Traveler</option>
              <option value="agent">I&apos;m a Travel Agent</option>
            </select>
            <Button className="w-full" disabled={loading}>{loading ? "Creating…" : "Register"}</Button>
          </form>
          <p className="text-center text-sm mt-5 text-muted-foreground">
            Already have an account? <Link href="/login" className="text-primary font-medium">Login</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function Field({ err, children }: { err?: string; children: React.ReactNode }) {
  return <div>{children}{err && <p className="text-xs text-destructive mt-1">{err}</p>}</div>;
}
