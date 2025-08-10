import React from 'react';
import { Plus, Eye, Folder } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ActionCard({ type }) {
  const navigate = useNavigate();

  const config = {
    create: {
      icon: <Plus className="w-8 h-8 text-white" />,
      title: "Create New Form",
      desc: "Start building your form from scratch",
      btnLabel: "Create New Form",
      btnAction: () => navigate('/create'),
      gradient: "from-purple-500 to-blue-400"
    },
    preview: {
      icon: <Eye className="w-8 h-8 text-white" />,
      title: "Preview Forms",
      desc: "Test your forms like an end user",
      btnLabel: "Preview Forms",
      btnAction: () => navigate('/preview'),
      gradient: "from-blue-500 to-indigo-400"
    },
    myforms: {
      icon: <Folder className="w-8 h-8 text-white" />,
      title: "My Forms",
      desc: "View and manage saved forms",
      btnLabel: "My Forms",
      btnAction: () => navigate('/myforms'),
      gradient: "from-indigo-500 to-purple-400"
    }
  };

  const { icon, title, desc, btnLabel, btnAction, gradient } = config[type];

  return (
    <div className="border rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition">
      <div className={`p-4 rounded-full bg-gradient-to-r ${gradient} mb-4`}>
        {icon}
      </div>
      <h3 className="font-semibold text-lg sm:text-xl lg:text-2xl text-[#b9c7c6]">{title}</h3>
      <p className="text-gray-500 text-sm sm:text-base mb-4">{desc}</p>
      <button
        onClick={btnAction}
        className={`w-full bg-gradient-to-r ${gradient} text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:opacity-90`}
      >
        {btnLabel}
      </button>
    </div>
  );
}
