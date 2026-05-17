import type { Metadata } from "next";
import React, { Suspense } from "react";
import { AuthScreen } from "@/components/auth-screen";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div />}>
      <AuthScreen mode="login" />
    </Suspense>
  );
}