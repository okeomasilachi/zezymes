"use client";

import React, { useState } from "react";
import { signIn, signUp } from "@/lib/auth-client";
import { useStore } from "@/context/store-context";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Sprout } from "lucide-react";

export function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, authMode, setAuthMode } = useStore();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await signIn.email({
        email: loginEmail,
        password: loginPassword,
      });

      if (res.error) {
        toast.error(res.error.message || "Failed to sign in. Check your credentials.");
      } else {
        toast.success("Welcome back to Zenith Energy Enzymes!");
        setIsAuthModalOpen(false);
      }
    } catch {
      toast.error("An unexpected error occurred during sign in.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await signUp.email({
        name: registerName,
        email: registerEmail,
        password: registerPassword,
      });

      if (res.error) {
        toast.error(res.error.message || "Registration failed.");
      } else {
        toast.success("Account created successfully!");
        setIsAuthModalOpen(false);
      }
    } catch {
      toast.error("An unexpected error occurred during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isAuthModalOpen} onOpenChange={setIsAuthModalOpen}>
      <DialogContent className="sm:max-w-md p-6 rounded-2xl bg-white text-slate-900 z-[9999]">
        <DialogHeader className="text-center sm:text-center pb-2">
          <div className="size-12 rounded-full bg-[#1E73BE] text-white flex items-center justify-center mx-auto mb-2">
            <Sprout className="size-7 text-emerald-300" />
          </div>
          <DialogTitle className="text-2xl font-black text-[#1E73BE]">
            Zenith Energy Enzymes
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Sign in to track orders, manage your wishlist, and access wholesale inquiries.
          </DialogDescription>
        </DialogHeader>

        <Tabs
          value={authMode}
          onValueChange={(val) => setAuthMode(val as "login" | "register")}
          className="w-full"
        >
          <TabsList className="grid grid-cols-2 w-full mb-4">
            <TabsTrigger value="login" className="font-bold">
              Sign In
            </TabsTrigger>
            <TabsTrigger value="register" className="font-bold">
              Create Account
            </TabsTrigger>
          </TabsList>

          {/* Login Tab */}
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="login-email">Email Address</Label>
                <Input
                  id="login-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="login-password">Password</Label>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      toast.info("Password reset instructions sent if email exists.");
                    }}
                    className="text-xs text-[#1E73BE] hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
                <Input
                  id="login-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="rounded-lg"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold"
              >
                {isLoading ? "Signing in..." : "Sign In to Zenith"}
              </Button>
            </form>
          </TabsContent>

          {/* Register Tab */}
          <TabsContent value="register">
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="register-name">Full Name or Company</Label>
                <Input
                  id="register-name"
                  type="text"
                  required
                  placeholder="e.g. Wilson Eromosele / Farm Enterprise"
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  className="rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="register-email">Email Address</Label>
                <Input
                  id="register-email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="rounded-lg"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="register-password">Create Password</Label>
                <Input
                  id="register-password"
                  type="password"
                  required
                  placeholder="At least 8 characters"
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="rounded-lg"
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-full bg-[#1E73BE] hover:bg-[#185ea0] text-white font-bold"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
