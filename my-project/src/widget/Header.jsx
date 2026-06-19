import React from "react";

const Header = () => {
  return (
    <div className="flex items-center justify-between px-8 py-6 bg-gradient-to-r from-neutral-900 to-neutral-800 rounded-[24px] shadow-lg mb-8">
      <h1 className="text-3xl font-black text-white tracking-tight">
        📋 Task Management
      </h1>
      <p className="text-neutral-300 font-semibold">
        Organize and manage your tasks efficiently
      </p>
    </div>
  );
};

export default Header;
