import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = { title: "Sign Up" };

export default function Signup() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16 lg:px-8">
      <div className="text-center">
        <Image src="/logo.png" alt="JoeNetz" width={56} height={56} className="mx-auto rounded-full" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink dark:text-crisp">
          Create your account
        </h1>
        <p className="mt-1 text-sm text-muted dark:text-crisp/60">Join JoeNetz — Tech Without Stress</p>
      </div>
      <div className="mt-8">
        <AuthForm mode="signup" />
      </div>
      <p className="mt-6 text-center text-sm text-muted dark:text-crisp/60">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-electric">Log in</Link>
      </p>
    </div>
  );
}
