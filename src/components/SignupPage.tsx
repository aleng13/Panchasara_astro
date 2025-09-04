import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';

export default function SignupPage() {
  const [role, setRole] = useState<'customer' | 'vendor'>('customer'); // State for toggle
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log('Signing up as:', role, {
      name: role === 'customer' ? name : undefined,
      businessName: role === 'vendor' ? businessName : undefined,
      email,
      password,
    });
    // Here you would typically send data to your backend API
  };

  return (
    <div className="relative flex flex-col m-6 bg-[hsl(30,20%,98%)] shadow-[0_4px_20px_hsl(18,65%,58%,0.15)] rounded-xl md:flex-row md:space-y-0 max-w-5xl w-full">
      
      {/* Left Side: Form */}
      <div className="flex flex-col justify-center p-8 md:p-14 md:w-1/2">
        <span className="font-display mb-3 text-4xl font-bold">Join Panchasara</span>
        <span className="font-light text-gray-500 mb-8">
          Sign up now to explore Kerala's finest home-baked delights.
        </span>

        {/* Role Toggle */}
        <div className="flex bg-[hsl(35,30%,92%)] rounded-lg p-1 mb-8">
          <button
            onClick={() => setRole('customer')}
            className={`flex-1 py-2 text-center rounded-md font-medium transition-colors ${
              role === 'customer' ? 'bg-[hsl(18,65%,58%)] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            I am a Customer
          </button>
          <button
            onClick={() => setRole('vendor')}
            className={`flex-1 py-2 text-center rounded-md font-medium transition-colors ${
              role === 'vendor' ? 'bg-[hsl(18,65%,58%)] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-200'
            }`}
          >
            I am a Vendor
          </button>
        </div>

        <form onSubmit={handleSignup}>
          {role === 'customer' && (
            <div className="py-2">
              <label htmlFor="name" className="mb-2 text-md font-medium">Your Name</label>
              <input 
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border border-[hsl(35,20%,85%)] rounded-xl placeholder:font-light focus:outline-none focus:border-[hsl(18,65%,58%)]"
                placeholder="John Doe"
                required
              />
            </div>
          )}

          {role === 'vendor' && (
            <div className="py-2">
              <label htmlFor="businessName" className="mb-2 text-md font-medium">Business Name</label>
              <input 
                type="text"
                id="businessName"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full p-3 border border-[hsl(35,20%,85%)] rounded-xl placeholder:font-light focus:outline-none focus:border-[hsl(18,65%,58%)]"
                placeholder="My Bakery Co."
                required
              />
            </div>
          )}

          <div className="py-2">
            <label htmlFor="email" className="mb-2 text-md font-medium">Email Address</label>
            <input 
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-[hsl(35,20%,85%)] rounded-xl placeholder:font-light focus:outline-none focus:border-[hsl(18,65%,58%)]"
              placeholder="your@email.com"
              required
            />
          </div>
          
          <div className="py-2">
            <label htmlFor="password" className="mb-2 text-md font-medium">Password</label>
            <input 
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-[hsl(35,20%,85%)] rounded-xl placeholder:font-light focus:outline-none focus:border-[hsl(18,65%,58%)]"
              required
            />
          </div>

          <div className="py-2 mb-6"> {/* Added mb-6 for spacing before button */}
            <label htmlFor="confirmPassword" className="mb-2 text-md font-medium">Confirm Password</label>
            <input 
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full p-3 border border-[hsl(35,20%,85%)] rounded-xl placeholder:font-light focus:outline-none focus:border-[hsl(18,65%,58%)]"
              required
            />
          </div>
          
          <button type="submit" className="w-full bg-[hsl(18,65%,58%)] text-white p-3 rounded-xl mb-6 font-semibold hover:bg-[hsl(18,65%,65%)] transition-colors">
            Create Account
          </button>
        </form>

        <div className="flex items-center justify-center mb-6">
          <div className="border-t border-[hsl(35,20%,85%)] flex-grow"></div>
          <span className="mx-4 text-gray-400 text-sm">or</span>
          <div className="border-t border-[hsl(35,20%,85%)] flex-grow"></div>
        </div>

        <button className="w-full border border-[hsl(35,20%,85%)] text-md p-3 rounded-xl mb-6 hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 font-medium">
          <FcGoogle size={22} />
          Sign Up with Google
        </button>
        
        <div className="text-center text-gray-500">
          Already have an account?
          <a href="/login" className="font-bold text-[hsl(25,15%,15%)] cursor-pointer hover:underline"> Login here</a>
        </div>
      </div>

      {/* Right Side: Image Panel - Dynamically change content based on role */}
      <div className="relative">
        <div className="w-[400px] h-full hidden md:flex items-center justify-center rounded-r-xl 
          bg-gradient-to-br from-[hsl(45,85%,65%)] to-[hsl(25,75%,60%)]
          p-8 text-white text-center">
          {role === 'customer' ? (
            <span className="font-display text-4xl font-bold">
              Discover Sweet Deals<br/>From Local Bakers 🍰
            </span>
          ) : (
            <span className="font-display text-4xl font-bold">
              Grow Your Bakery<br/>Business With Us 📈
            </span>
          )}
        </div>
      </div>

    </div>
  );
}