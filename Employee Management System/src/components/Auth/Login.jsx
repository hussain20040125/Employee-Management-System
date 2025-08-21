import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    function submitHandler(e) {
        e.preventDefault()
        console.log("Entered email is ", email);
        console.log("Entered password is ", password);

        handleLogin(email,password)

        setEmail('')
        setPassword('')


    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
            <div className="w-full max-w-md bg-[#111827] p-8 rounded-lg shadow-lg">               
                {/* Title */}
                <h2 className="text-2xl font-semibold text-center text-white mb-6">
                    Sign in to your account
                </h2>
                <form onSubmit={(e) => { submitHandler(e) }}>
                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Email address
                        </label>
                        <input
                            type="email"
                            required
                            placeholder='Enter Your Email'
                            value={email}
                            onChange={(e) => { setEmail(e.target.value) }}
                            className="w-full px-3 py-2 rounded-md bg-[#1f2937] text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            placeholder='Enter Your Password'
                            required
                            onChange={(e) => { setPassword(e.target.value) }}
                            className="w-full px-3 py-2 rounded-md bg-[#1f2937] text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Remember me + Forgot password */}
                    <div className="flex items-center justify-between mb-6">
                        <label className="flex items-center text-sm text-gray-300">
                            <input type="checkbox" className="mr-2 rounded" />
                            Remember me
                        </label>
                        <a href="#" className="text-sm text-indigo-400 hover:underline">
                            Forgot password?
                        </a>
                    </div>

                    {/* Sign In button */}
                    <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-md mb-6">
                        Sign in
                    </button>
                </form>
                {/* Or continue with */}
                <div className="flex items-center mb-6">
                    <hr className="flex-grow border-gray-600" />
                    <span className="px-3 text-gray-400 text-sm">Or continue with</span>
                    <hr className="flex-grow border-gray-600" />
                </div>

                {/* Social buttons */}
                <div className="flex gap-4">
                    <button className="flex items-center justify-center w-1/2 px-4 py-2 bg-[#1f2937] hover:bg-[#374151] text-white rounded-md">
                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5 mr-2" />
                        Google
                    </button>
                    <button className="flex items-center justify-center w-1/2 px-4 py-2 bg-[#1f2937] hover:bg-[#374151] text-white rounded-md">
                        <img src="https://www.svgrepo.com/show/512317/github-142.svg" alt="GitHub" className="w-5 h-5 mr-2 invert" />
                        GitHub
                    </button>
                </div>               
            </div>
        </div>
    );
}

export default Login
