import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEye, FaEyeSlash, FaFacebookF, FaGoogle, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { useForm } from "react-hook-form";

export default function AuthModal() {
  const [mode, setMode] = useState("signin");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const [show, setShow] = useState(false);


  const fade = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.35 }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="relative w-[400px] bg-white rounded-xl shadow-xl p-8">
      
        <button className="absolute right-4 top-4 text-xl">×</button>

        <AnimatePresence mode="wait">
          {mode === "signin" ? (
            <motion.div key="signin" {...fade}>
              <h1 className="text-3xl font-semibold mb-2 text-center">Sign in</h1>
              <p className="text-gray-500 text-center mb-6 text-sm">
                Sign in to your account using email and password provided
                during registration.
              </p>

              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                placeholder="Your working email"
                className="w-full border rounded-lg p-3 mb-4"
              />

              <label className="block text-sm mb-1">Password</label>
              <div className="relative mb-4">
                <input
                  type={show ? "text" : "password"}
                  className="w-full border rounded-lg p-3 pr-10" {...register("parol", {require:true})}
                />{show? <FaEyeSlash className="absolute right-3 top-3.5 cursor-pointer" onClick={()=>setShow(false)}/>: <FaEye className="absolute right-3 top-3.5 cursor-pointer" onClick={()=>setShow(true)}/>}
                <span className="absolute right-3 top-3.5 cursor-pointer"></span>
              </div>
              <div className="flex justify-between items-center mb-6">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="accent-red-500" /> Keep me signed in
                </label>
                <a className="text-red-500 text-sm cursor-pointer">Forgot password?</a>
              </div>

              <button className="w-full p-3 rounded-lg bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold">
                Sign in
              </button>

              <p className="text-center mt-4 text-sm">
                Don't have an account?{' '}
                <span
                  className="text-red-500 cursor-pointer"
                  onClick={() => setMode("signup")}
                >
                  Sign up
                </span>
              </p>
<div className="flex justify-center gap-4 mt-3">
  <button className="w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer hover:bg-blue-600 hover:text-white transition">
    <FaFacebookF />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer hover:bg-red-500 hover:text-white transition">
    <FaGoogle />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer hover:bg-sky-500 hover:text-white transition">
    <FaTwitter />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-full border cursor-pointer hover:bg-blue-700 hover:text-white transition">
    <FaLinkedinIn />
  </button>
</div>
            </motion.div>
          ) : (
            <motion.div key="signup" {...fade}>
              <h1 className="text-3xl font-semibold mb-2 text-center">Sign up</h1>
              <p className="text-gray-500 text-center mb-6 text-sm">
                Registration takes less than a minute but gives you full control
                over your studying.
              </p>

              <label className="block text-sm mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full border rounded-lg p-3 mb-4"
              />

              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                placeholder="Your working email"
                className="w-full border rounded-lg p-3 mb-4"
              />


              <label className="block text-sm mb-1">Password</label>
              <div className="relative mb-4">
                <input type="password" className="w-full border rounded-lg p-3 pr-10" />
                <span className="absolute right-3 top-3.5 cursor-pointer"></span>
              </div>

              <label className="block text-sm mb-1">Confirm Password</label>
              <div className="relative mb-4">
                <input type="password" className="w-full border rounded-lg p-3 pr-10" />
                <span className="absolute right-3 top-3.5 cursor-pointer"></span>
              </div>

              <label className="flex items-center gap-2 text-sm mb-6">
                <input type="checkbox" className="accent-red-500" /> Remember me
              </label>

              <button className="w-full p-3 rounded-lg bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold">
                Sign up
              </button>

              <p className="text-center mt-4 text-sm">
                Already have an account?{' '}
                <span
                  className="text-red-500 cursor-pointer"
                  onClick={() => setMode("signin")}
                >
                  Sign in
                </span>
              </p>

              <div className="mt-6 text-center text-sm text-gray-500">Or sign in with</div>
              <div className="flex justify-center gap-4 mt-3">
  <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-blue-600 hover:text-white transition">
    <FaFacebookF />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-red-500 hover:text-white transition">
    <FaGoogle />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-sky-500 hover:text-white transition">
    <FaTwitter />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-full border hover:bg-blue-700 hover:text-white transition">
    <FaLinkedinIn />
  </button>
</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
