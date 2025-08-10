import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Settings, Plus, Eye, Folder } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="shadow-sm py-4 bg-[#21243b]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center px-4 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 hover:opacity-80 transition mb-4 sm:mb-0"
        >
          <div className="p-2 rounded-lg bg-gradient-to-r from-purple-100 to-blue-50">
            <Settings className="w-6 h-6 text-purple-600" />
          </div>
          <span className="font-bold text-lg text-blue-600">FormBuilder</span>
        </Link>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button
            onClick={() => navigate('/create')}
            className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-blue-400 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:opacity-90"
          >
            <Plus className="w-4 h-4" /> Create Form
          </button>
          <button
            onClick={() => navigate('/myforms')}
            className="w-full sm:w-auto border px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-black bg-white hover:bg-gray-700 hover:text-white"
          >
            <Folder className="w-4 h-4" /> My Forms
          </button>
        </div>
      </div>
    </nav>
  );
}
