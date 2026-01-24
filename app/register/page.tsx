"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();

  const handleNext = () => {
    alert("Registration data saved (demo)");
    router.push("/login");
  };

  return (
    <div
      className="
        min-h-screen flex
        bg-gray-50
        transition-colors duration-300
      "
    >
      {/* LEFT IMAGE */}
      <div className="hidden md:block md:w-1/2 relative">
        <Image
          src="/register-image.jpg"
          alt="Gym"
          fill
          className="object-cover"
        />
        {/* overlay for premium feel */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* RIGHT FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6">
        <div
          className="
            w-full max-w-md
            bg-white
            rounded-2xl
            px-8 py-8
            shadow-xl
            border border-gray-200
          "
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Let’s get started
          </h2>

          {/* FIRST + LAST NAME */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input className={input} placeholder="Enter your first name" />
            <input className={input} placeholder="Enter your last name" />
          </div>

          {/* DOB */}
          <div className="mb-4">
            <input type="date" className={input} />
          </div>

          {/* PHONE */}
          <div className="mb-4">
            <input className={input} placeholder="071 234 5678" />
          </div>

          {/* ADDRESS */}
          <div className="mb-4">
            <input className={input} placeholder="Enter your address" />
          </div>

          {/* COUNTRY */}
          <div className="mb-4">
            <select className={input}>
              <option>Sri Lanka</option>
              <option>India</option>
            </select>
          </div>

          {/* GENDER */}
          <div className="mb-4">
            <select className={input}>
              <option>Select your gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <input
              type="password"
              className={input}
              placeholder="Enter your password"
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mb-4">
            <input
              type="password"
              className={input}
              placeholder="Confirm your password"
            />
          </div>

          {/* MEMBERSHIP */}
          <div className="mb-4">
            <select className={input}>
              <option>Physical Member</option>
            </select>
          </div>

          {/* REFERRAL */}
          <div className="mb-6">
            <input
              className={input}
              placeholder="Add a code to get a discount"
            />
          </div>

          {/* NEXT BUTTON */}
          <button
            onClick={handleNext}
            className="
              w-full h-11 rounded-full
              bg-brand-primary hover:brightness-90
              text-brand-dark font-semibold
              shadow-lg hover:shadow-xl
              transition
            "
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

/* INPUT STYLE – DASHBOARD CONSISTENT */
const input =
  `
    w-full h-11 rounded-xl px-3 text-sm
    bg-gray-50
    border border-gray-300
    text-gray-900
    outline-none
    focus:ring-2 focus:ring-brand-primary
    transition
  `;
