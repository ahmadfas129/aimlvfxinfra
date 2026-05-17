import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const signupSchema = loginSchema.extend({
  name: z.string().min(2),
  company: z.string().min(2).optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(8),
  password: z.string().min(8),
});

export const checkoutSchema = z.object({
  planId: z.string().min(1),
});

export const resourceUpdateSchema = z.object({
  id: z.string().min(1),
  action: z.enum(["start", "stop", "scale", "refresh"]),
});

export const messageSchema = z.object({
  title: z.string().min(2),
  body: z.string().min(2),
});