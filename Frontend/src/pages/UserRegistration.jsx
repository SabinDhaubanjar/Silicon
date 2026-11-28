import React from 'react'

const UserRegistration = () => {
  return (
    <div className="min-h-screen w-full bg-black text-white p-4 flex justify-center items-center">

      <form className="w-full max-w-md flex flex-col gap-4 px-6 py-8 bg-gray-950 border border-gray-800 rounded-2xl shadow-2xl">

        <div className="mb-4">
          <h2 className="text-2xl font-bold text-center">
            Registration Form
          </h2>
          <p className="text-sm text-gray-400 text-center mt-2">
            Create your account to get started.
          </p>
        </div>

        {/* Fullname */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Fullname</label>
          <input
            type="text"
            placeholder="Enter your fullname"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Username */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Contact</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 mt-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Create Account
        </button>

        <p className="text-sm text-gray-400 text-center">
          Already have an account?{" "}
          <a href="/login" className="text-blue-500 hover:text-blue-400">
            Login
          </a>
        </p>

      </form>
    </div>

  )
}

export default UserRegistration