import React from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <CheckSquare className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome to My Task Manager
          </h1>
          <p className="text-gray-600 text-lg">
            Stay organized and get things done efficiently
          </p>
        </div>
        
        <div className="space-y-4">
          <Link 
            to="/login"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 block"
          >
            Login
          </Link>
          
          <Link 
            to="/signup"
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-6 rounded-lg transition duration-200 border border-gray-300 block"
          >
            Signup
          </Link>
          
          <Link 
            to="/dashboard"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 block"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;