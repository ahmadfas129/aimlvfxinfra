import type { Metadata } from "next";
import React, { Suspense } from "react";
import { AuthScreen } from "@/components/auth-screen";

export const metadata: Metadata = {
  title: "Forgot password",
};

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div />}>
      <AuthScreen mode="forgot" />
    </Suspense>
  );
}