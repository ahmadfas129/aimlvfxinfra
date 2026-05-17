import type { Metadata } from "next";
import React, { Suspense } from "react";
import { AuthScreen } from "@/components/auth-screen";

export const metadata: Metadata = {
  title: "Signup",
};

export default function SignupPage() {
  return (
    <Suspense fallback={<div />}>
      <AuthScreen mode="signup" />
    </Suspense>
  );
}