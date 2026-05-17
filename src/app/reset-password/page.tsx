import type { Metadata } from "next";
import React, { Suspense } from "react";
import { AuthScreen } from "@/components/auth-screen";

export const metadata: Metadata = {
  title: "Reset password",
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div />}>
      <AuthScreen mode="reset" />
    </Suspense>
  );
}