import React from "react";
import Navlists from "./Navlist"; // Импортируем ваш компонент со списком ссылок

const Navbar = () => {
  return (
    <aside className="w-[260px] h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 pt-5">
      <div className="flex-1">
        <Navlists />
      </div>
    </aside>
  );
};

export default Navbar;