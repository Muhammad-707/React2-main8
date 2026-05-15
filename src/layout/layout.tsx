// src/layout/layout.tsx
import React from "react";
import Navbar from "@/components/shared/Navbar"; // Проверь путь к файлу Navbar
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex">
      <Navbar />
      <main className="flex-1 ml-[260px] bg-[#F8FAFC] min-h-screen p-8">
        <Outlet /> 
      </main>
    </div>
  );
}