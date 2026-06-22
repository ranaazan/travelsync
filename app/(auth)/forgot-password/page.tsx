"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plane, ArrowLeft, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");
    setLoading(true);
    // Simulate API call — wire up to /api/auth/forgot-password when ready
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
    toast.success("Reset link sent!");
  }

  return (
    <div className="min-h-screen grid place-items-center bg-muted/30 px-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8">
          <Link href="/" className="flex items-center justify-center gap-2 font-bold text-xl mb-6">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground">
              <Plane className="h-5 w-5" />
            </span>
            TravelSync
          </Link>

          {sent ? (
            <div className="text-center py-4">
              <span className="grid place-items-center h-16 w-16 rounded-full bg-primary/10 mx-auto mb-4">
                <Mail className="h-8 w-8 text-primary" />
              </span>
              <h1 className="text-2xl font-bold">Check your inbox</h1>
              <p className="text-muted-foreground text-sm mt-2 max-w-xs mx-auto">
                We sent a password reset link to <strong>{email}</strong>. It expires in 30 minutes.
              </p>
              <Link href="/login">
                <Button className="mt-6 w-full">Back to login</Button>
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-center">Forgot your password?</h1>
              <p className="text-muted-foreground text-center text-sm mt-1">
                Enter your email and we&apos;ll send you a reset link.
              </p>
              <form onSubmit={onSubmit} className="space-y-4 mt-6">
                <Input
                  placeholder="you@email.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button className="w-full" disabled={loading}>
                  {loading ? "Sending…" : "Send reset link"}
                </Button>
              </form>
              <Link href="/login" className="flex items-center justify-center gap-1 text-sm text-muted-foreground mt-5 hover:text-primary">
                <ArrowLeft className="h-4 w-4" /> Back to login
              </Link>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
