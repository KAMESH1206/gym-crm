"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      router.push("/dashboard");
    } else {
      alert("Enter email and password");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gray-50 transition-colors duration-300 " >
      {/* CARD */}
      <div
        className="w-full max-w-md px-8 py-10 rounded-2xl bg-white shadow-xl border border-gray-200" >
        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Log In
          </h1>

          <Image
            src="/gym-logo.png"
            alt="Logo"
            width={110}
            height={30}
            className="object-contain"
          />
        </div>

        <hr className="border-gray-200 mb-6" />

        {/* SUB TEXT */}
        <p className="text-sm text-gray-600 font-normal mb-7 leading-relaxed">
          Welcome back! Log in with your Email or User Name to continue.
        </p>

        {/* EMAIL */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Email Address or User Name
          </label>
          <input
            type="text"
            placeholder="E-mail / User Name"
            className="  w-full h-12 rounded-xl px-4 text-sm  bg-gray-50  border border-gray-300  text-gray-900  focus:outline-none focus:ring-2 focus:ring-brand-primary
            "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Password"
            className="
              w-full h-12 rounded-xl px-4 text-sm
              bg-gray-50
              border border-gray-300
              text-gray-900
              focus:outline-none focus:ring-2 focus:ring-brand-primary
            "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* REMEMBER + FORGOT */}
        <div className="flex items-center justify-between mb-7">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              className="accent-brand-primary w-4 h-4"
            />
            Remember me
          </label>

          <span className="text-sm text-brand-primary font-medium cursor-pointer hover:underline">
            Forgot password?
          </span>
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="
            w-full h-12 rounded-full
            bg-brand-primary hover:brightness-90
            text-brand-dark font-semibold tracking-wide
            shadow-lg hover:shadow-xl
            transition mb-7
          "
        >
          Log in
        </button>

        {/* REGISTER */}
        <p className="text-center text-sm text-gray-700 mb-7">
          Why Create an Account? Create new account and{" "}
          <Link
            href="/register"
            className="text-brand-primary font-semibold hover:underline"
          >
            Register Now
          </Link>
        </p>

        {/* OR LINE */}
        <div className="flex items-center gap-4 mb-7">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            or
          </span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {/* SOCIAL BUTTONS */}
        <div className="flex gap-4">
          <button
            className="
              flex-1 h-12 rounded-xl flex items-center justify-center gap-2
              bg-gray-50
              border border-gray-300
              text-gray-700
              hover:bg-gray-100
              transition
            "
          >
            <Image src="/google-logo.png" alt="Google" width={22} height={22} />
            Google
          </button>

          <button
            className="
              flex-1 h-12 rounded-xl flex items-center justify-center gap-2
              bg-gray-50
              border border-gray-300
              text-gray-700
              hover:bg-gray-100
              transition
            "
          >
            <Image src="/facebook-logo.png" alt="Facebook" width={22} height={22} />
            Facebook
          </button>
        </div>
      </div>
    </div>
  );
}
