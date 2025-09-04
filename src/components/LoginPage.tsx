import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
// Import the 'motion' component from Framer Motion
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Logging in with:', { email, password });
  };

  return (
    // MAIN CONTAINER: Forces full viewport height and prevents page scroll
    <div className="flex items-center justify-center h-screen overflow-hidden bg-[hsl(32,25%,97%)]">
      
      {/* ANIMATED CARD: We wrap the main container in a motion.div for a slick entry animation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative flex w-full max-w-4xl m-4 bg-white shadow-2xl rounded-2xl overflow-hidden"
      >
        
        {/* Left Side: Form */}
        <div className="flex flex-col justify-center w-full p-8 md:p-14 md:w-1/2">
          <span className="font-display mb-3 text-4xl font-bold">Welcome to Panchasara</span>
          <span className="font-light text-gray-500 mb-8">Sign in to continue your culinary journey</span>

          <form onSubmit={handleLogin}>
            {/* IMPROVED INPUTS: Note the added transition classes for smoother focus effects */}
            <div className="py-3">
              <label htmlFor="email" className="mb-2 text-md font-medium">Email Address</label>
              <input 
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg placeholder:font-light focus:outline-none focus:ring-2 focus:ring-[hsl(18,65%,58%)] focus:border-transparent transition-all duration-300"
                placeholder="your@email.com"
                required
              />
            </div>
            
            <div className="py-3">
              <label htmlFor="pass" className="mb-2 text-md font-medium">Password</label>
              <input 
                type="password"
                id="pass"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg placeholder:font-light focus:outline-none focus:ring-2 focus:ring-[hsl(18,65%,58%)] focus:border-transparent transition-all duration-300"
                required
              />
            </div>

            <div className="flex justify-between w-full py-4">
              <div className="flex items-center">
                <input type="checkbox" id="ch" className="mr-2 accent-[hsl(18,65%,58%)]" />
                <label htmlFor="ch" className="text-md">Remember me</label>
              </div>
              <a href="/forgot-password" className="font-bold text-md cursor-pointer hover:underline text-[hsl(18,65%,58%)]">Forgot password?</a>
            </div>
            
            {/* IMPROVED BUTTON: Added transitions for a more satisfying hover/click feel */}
            <button type="submit" className="w-full bg-[hsl(18,65%,58%)] text-white p-3 rounded-lg mb-6 font-semibold hover:bg-[hsl(18,65%,65%)] hover:scale-105 active:scale-100 transition-all duration-300">
              Login
            </button>
          </form>

          <div className="flex items-center justify-center mb-6">
            <div className="border-t border-gray-300 flex-grow"></div>
            <span className="mx-4 text-gray-400 text-sm">or</span>
            <div className="border-t border-gray-300 flex-grow"></div>
          </div>

          <button className="w-full border border-gray-300 text-md p-3 rounded-lg mb-6 hover:bg-gray-50 hover:scale-105 active:scale-100 transition-all duration-300 flex items-center justify-center gap-2 font-medium">
            <FcGoogle size={22} />
            Continue with Google
          </button>
          
          <div className="text-center text-gray-500">
            Don't have an account?
            <a href="/signup" className="font-bold text-black cursor-pointer hover:underline"> Sign up now</a>
          </div>
        </div>

        {/* Right Side: VISUALLY RICH Image Panel */}
        <div className="relative hidden md:block md:w-1/2">
          {/* Background Image - Find a beautiful bakery/Kerala-themed image */}
          <div className="absolute inset-0 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1050&q=80')]"></div>
          
          {/* Gradient Overlay - Keeps brand colors and ensures text is readable */}
          <div className="absolute inset-0 bg-gradient-to-br from-[hsl(45,85%,65%)] to-[hsl(25,75%,60%)] opacity-80"></div>

          {/* Text Content - Now sits on top of the rich background */}
          <div className="relative flex h-full items-center justify-center">
            <span className="font-display text-4xl text-white font-bold text-center p-8 leading-tight">
              Artisanal Bakes,<br/>From Kerala's Heart
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}