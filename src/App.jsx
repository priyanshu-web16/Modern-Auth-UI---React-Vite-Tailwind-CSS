import { useState } from "react";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
      
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        
        {/* Left Side (Image / Branding) */}
        <div className="hidden md:flex flex-col justify-center items-center bg-linear-to-br from-purple-700 to-indigo-800 text-white p-10">
          <h1 className="text-4xl font-bold mb-4">Welcome</h1>
          <p className="text-center opacity-80">
            Join us and explore a seamless experience with secure authentication.
          </p>
        </div>

        {/* Right Side (Form) */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            {isLogin ? "Login" : "Sign Up"}
          </h2>

          <form className="space-y-4">
            
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            />

            {!isLogin && (
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              />
            )}

            {/* Forgot Password */}
            {isLogin && (
              <div className="text-right text-sm text-purple-600 cursor-pointer">
                Forgot Password?
              </div>
            )}

            {/* Button */}
            <button
              className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-3 text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Social Buttons */}
          <div className="space-y-3">
            <button className="w-full border py-2 rounded-lg hover:bg-gray-50">
              Continue with Google
            </button>
            <button className="w-full border py-2 rounded-lg hover:bg-gray-50">
              Continue with GitHub
            </button>
          </div>

          {/* Toggle */}
          <p className="text-center mt-6 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-purple-600 font-semibold"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}