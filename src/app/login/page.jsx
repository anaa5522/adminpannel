"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
           "${process.env.NEXT_PUBLIC_API_URL}/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Login Failed"
        );
      }

      localStorage.setItem(
        "token",
        data.token
      );

      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#e9ecef] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">

      <div
        className="
          w-full
          max-w-[420px]
          bg-white
          rounded-[25px]
          sm:rounded-[30px]
          shadow-2xl
          p-6
          sm:p-8
          md:p-10
        "
      >
        <form
          onSubmit={handleLogin}
          className="w-full"
        >
          {/* Logo */}
          <div className="flex justify-center mb-5 sm:mb-6">
            <Image
              src="/Latiyal Logo Final.png"
              alt="Company Logo"
              width={180}
              height={80}
              priority
              className="w-[100px] sm:w-[170px] md:w-[150px] h-auto object-contain"
            />
          </div>

          {/* Heading */}
          <h2 className="text-center text-2xl sm:text-3xl font-bold text-[#FCB13B] mb-6 sm:mb-8">
            Welcome Back !
          </h2>

          {/* Error */}
          {error && (
            <div className="mb-5 bg-red-100 border border-red-300 text-red-600 p-3 rounded-lg text-center text-sm">
              {error}
            </div>
          )}

          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
              EMAIL ID
            </label>

            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
              className="
                w-full
                text-black
                px-4 sm:px-5
                py-3
                rounded-full
                text-sm
                border
                border-gray-300
                shadow-sm
                outline-none
                focus:ring-2
                focus:ring-[#FCB13B]
                focus:border-transparent
              "
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
              PASSWORD
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              className="
                w-full
                text-black
                px-4 sm:px-5
                py-3
                rounded-full
                text-sm
                border
                border-gray-300
                shadow-sm
                outline-none
                focus:ring-2
                focus:ring-[#FCB13B]
                focus:border-transparent
              "
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right mb-6 sm:mb-8">
            <button
              type="button"
              className="
                text-[#FCB13B]
                text-sm
                hover:underline
              "
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3
              rounded-full
              bg-[#FCB13B]
              text-white
              text-base
              sm:text-lg
              font-semibold
              shadow-lg
              hover:bg-[#e09d2d]
              transition
              duration-300
              disabled:opacity-50
            "
          >
            {loading
              ? "Logging In..."
              : "Log In"}
          </button>
        </form>
      </div>
    </div>
  );
}
