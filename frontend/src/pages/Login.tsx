import React, { useState } from 'react';
import { Laptop, Package, FileText, ShieldCheck, Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Yahan aapka backend login API call aayega
    console.log({ email, password });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      {/* Main Card */}
      <div className="w-full max-w-[980px] bg-white rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden flex flex-col md:flex-row">

        {/* LEFT PANEL - Blue */}
        <div className="md:w-[44%] bg-[#1E3A8A] bg-[linear-gradient(135deg,#1E3A8A_0%,#1D3E8F_50%,#17327A_100%)] relative p-8 md:p-10 flex flex-col justify-between text-white overflow-hidden">
          {/* Subtle Grid Pattern */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10">
            {/* Brand Header */}
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-lg bg-[#2563EB] flex items-center justify-center shadow-md">
                <Laptop className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-medium text-[15px] tracking-tight">
                Laptop Store — LIMS
              </span>
            </div>

            {/* Hero Text */}
            <h1 className="text-[28px] md:text-[30px] font-bold tracking-tight leading-tight mb-3">
              Inventory Control Center
            </h1>
            <p className="text-blue-200 text-[13.5px] leading-relaxed mb-10 max-w-[320px]">
              Centralized hardware lifecycle, stock allocation, and audit operations for authorized personnel.
            </p>

            {/* Feature List */}
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-800/40 border border-blue-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Package className="w-4 h-4 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-[13.5px] mb-1">
                    Real-time Stock Tracking
                  </h3>
                  <p className="text-blue-200 text-[12.5px] leading-relaxed">
                    Live SKU counts, serial numbers, and warehouse status.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-800/40 border border-blue-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <FileText className="w-4 h-4 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-[13.5px] mb-1">
                    Immutable Sales & Audit Ledger
                  </h3>
                  <p className="text-blue-200 text-[12.5px] leading-relaxed">
                    Tamper-evident transaction logs for every unit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-800/40 border border-blue-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4 text-blue-200" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-[13.5px] mb-1">
                    Role-Based Access Control
                  </h3>
                  <p className="text-blue-200 text-[12.5px] leading-relaxed">
                    Granular permissions for staff, managers, and auditors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Status Pill */}
          <div className="relative z-10 mt-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F1F4B]/80 border border-blue-400/15">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="text-blue-100 text-[11px] font-medium tracking-wide">
                System Online · v1.0
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - White */}
        <div className="md:w-[56%] bg-white p-8 md:p-14 flex flex-col justify-center">
          <div className="max-w-[380px] mx-auto w-full">
            <h2 className="text-[26px] font-bold text-gray-900 tracking-tight mb-1.5">
              Welcome back
            </h2>
            <p className="text-gray-500 text-[13.5px] mb-8">
              Sign in to your inventory account
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-gray-700 text-[13px] font-medium mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-gray-700 text-[13px] font-medium mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Keep me signed in */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="keepSignedIn"
                  className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="keepSignedIn" className="text-gray-600 text-[13px]">
                  Keep me signed in
                </label>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full py-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-[14px] rounded-lg transition shadow-sm mt-2"
              >
                Sign In
              </button>
            </form>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-gray-100">
              <p className="text-gray-400 text-[12px] text-center leading-relaxed">
                Protected internal system. Contact your administrator if you need account access.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}