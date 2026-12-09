import React from 'react'
function App() {
  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow">

        <a href="#" className="flex items-center justify-center mb-6 text-2xl font-bold text-gray-900">
          <img
            className="w-8 h-8 mr-2"
            src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/logo.svg"
            alt="logo"
          />
          SpyCoder
        </a>

        <h1 className="text-xl font-bold mb-6 text-gray-900">
          Sign in to your account
        </h1>

        <form className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Your email
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              className="w-full p-2.5 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full p-2.5 border border-gray-300 rounded-lg"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="#" className="text-sm text-blue-600">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-5 py-2.5"
          >
            Sign in
          </button>

          <p className="text-sm text-gray-500">
            Don't have an account yet?
            <a href="#" className="text-blue-600 ml-1">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </section>
  );
}

export default App;