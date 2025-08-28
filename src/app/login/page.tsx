'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    // Simple validation for demonstration
    if (username === '' || password === '') {
      setError('Harap isi semua kolom.');
      return;
    }
    // Simulate login logic (replace with actual authentication logic)
    if (username === 'admin' && password === 'password') {
      alert('Login berhasil!');
      setError('');
      // Redirect to dashboard or another page
      window.location.href = '/addberita';
    } else {
      setError('Username atau password salah.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-100 via-white to-coral-200 flex items-center justify-center font-['Poppins']">
      <style jsx global>{`
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% {
            box-shadow: 0 0 8px rgba(255, 127, 127, 0.3);
          }
          50% {
            box-shadow: 0 0 12px rgba(255, 127, 127, 0.5);
          }
        }
      `}</style>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/80 p-8 rounded-2xl shadow-xl backdrop-blur-lg border border-teal-200 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-teal-900 text-center mb-6">Login</h2>
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
        <div className="space-y-6">
          <div className="relative">
            <User className="absolute top-3 left-3 w-5 h-5 text-teal-600" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          <div className="relative">
            <Lock className="absolute top-3 left-3 w-5 h-5 text-teal-600" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-teal-200 focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors animate-pulse-slow"
          >
            Login
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;