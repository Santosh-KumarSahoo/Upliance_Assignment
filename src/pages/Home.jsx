import React from 'react';
import { useNavigate } from 'react-router-dom';
import ActionCard from '../components/ActionCard';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="inline-block px-4 py-1 bg-purple-100 text-purple-700 rounded-full text-sm sm:text-base mb-4">
        🚀 No-Code Form Builder
      </div>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-500 mb-2">
        Build Beautiful Forms
      </h1>
      <h2 className="text-xl sm:text-2xl lg:text-3xl text-blue-400 mb-4">
        In Minutes, Not Hours
      </h2>
      <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto mb-6">
        Create dynamic forms with custom validations, derived fields, and beautiful UI.
        No coding required, fully responsive, and stores everything locally.
      </p>

      <button
        onClick={() => navigate('/create')}
        className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-400 text-white px-6 py-3 rounded-lg shadow hover:opacity-90 mb-12"
      >
        Start Building Now →
      </button>

      <h3 className="text-lg sm:text-xl font-bold mb-6 text-[#b9c7c6]">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        <ActionCard type="create" />
        <ActionCard type="myforms" />
      </div>
    </div>
  );
}

