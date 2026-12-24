import React, { useContext, useState } from "react";
import { UserContext } from "../Context/UserContext";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Loading from "./Loading";

const SignUpPage = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { SignUp, createLoading } = useContext(UserContext);

  const create = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return toast.error("Please fill all fields");
    }

    const data = {
      name: name.trim(),
      email: email.trim(),
      password: password,
    };

    SignUp(data);
  };

  if (createLoading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center px-4 py-20 sm:px-6 lg:px-8 relative">

      <a
        href="/"
        className="
          absolute top-4 left-4
          sm:top-6 sm:left-6
          flex items-center gap-2
          px-3 py-2 sm:px-4 sm:py-2
          rounded-lg
          bg-white/10 backdrop-blur-xl
          border border-white/20
          text-gray-200
          text-xs sm:text-sm
          font-medium
          hover:bg-white hover:text-black
          transition-all duration-300
          shadow-lg
        "
      >
        <span className="text-base sm:text-lg">←</span>
        <span>Back to Home</span>
      </a>

      <div
        className="
          w-full
          max-w-sm
          sm:max-w-md
          bg-white/10
          backdrop-blur-xl
          border border-white/20
          shadow-2xl
          rounded-2xl
          p-5
          sm:p-8
        "
      >

        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Welcome To Time Verse
          </h2>

          <p className="mt-2 text-gray-300 text-xs sm:text-sm leading-relaxed">
            Create your account to start your luxury journey
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200">
            Full Name
          </label>

          <input
            value={name}
            onChange={(e) => setname(e.target.value)}
            type="text"
            className="
              mt-2
              w-full
              px-4 py-3
              rounded-lg
              bg-black/40
              border border-gray-600
              text-white
              text-sm sm:text-base
              placeholder:text-gray-500
              focus:outline-none
              focus:ring-2
              focus:ring-white
              transition
            "
            placeholder="Enter your name"
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-200">
            Email Address
          </label>

          <input
            value={email}
            onChange={(e) => setemail(e.target.value)}
            type="email"
            className="
              mt-2
              w-full
              px-4 py-3
              rounded-lg
              bg-black/40
              border border-gray-600
              text-white
              text-sm sm:text-base
              placeholder:text-gray-500
              focus:outline-none
              focus:ring-2
              focus:ring-white
              transition
            "
            placeholder="Enter your email"
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-200">
            Password
          </label>

          <div className="relative mt-2">

            <input
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              type={showPassword ? "text" : "password"}
              className="
                w-full
                px-4 py-3 pr-12
                rounded-lg
                bg-black/40
                border border-gray-600
                text-white
                text-sm sm:text-base
                placeholder:text-gray-500
                focus:outline-none
                focus:ring-2
                focus:ring-white
                transition
              "
              placeholder="Create a password"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>

          </div>
        </div>

        <button
          onClick={create}
          type="button"
          className="
            mt-6
            w-full
            py-3
            px-4
            rounded-lg
            bg-white
            text-black
            text-sm sm:text-base
            font-semibold
            hover:bg-gray-300
            active:scale-[0.98]
            transition-all duration-200
          "
        >
          Create Account
        </button>

        <p className="mt-5 sm:mt-6 text-center text-xs sm:text-sm text-gray-300">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-white font-semibold hover:underline"
          >
            Login now
          </a>
        </p>

      </div>
    </div>
  );
};

export default SignUpPage;