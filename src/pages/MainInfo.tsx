import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export default function MainInfo() {
  const { id } = useParams(); 
  const item = useSelector((state: any) => 
    state.users.users.find((u: any) => u.id === Number(id))
  );

  return (
    <div className=" max-w-7xl mx-auto font-sans animate-in fade-in duration-500 mt-[-20px]">
      <nav className="flex items-center gap-2 text-gray-400 text-sm mb-8">
        <Link to="/" className="hover:text-black font-medium">Main</Link> 
        <ChevronRight size={14} />
        <Link to="/" className="hover:text-black font-medium">Latest job</Link> 
        <ChevronRight size={14} />
        <span className="text-gray-800 font-medium">{item.category}</span>
      </nav>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-[40px] font-bold text-slate-800 leading-tight">{item.name2}</h1>
        <Button className="bg-[#2196F3] hover:bg-[#1E88E5] text-white px-10 py-6 rounded-md uppercase font-bold text-[16px] shadow-md">
          Apply
        </Button>
      </div>
      <hr className="border-gray-200 mb-10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <InfoTile title="Closing date" value="29/11/2023" />
        <InfoTile title="Category" value={item.category} />
        <InfoTile title="Seniority" value={item.level} />
        <InfoTile title="Location" value={item.city2} />
      </div>

      <div className="space-y-12 text-[#4A4A4A] text-[16px] leading-[1.7] max-w-5xl">
        <section>
          <h2 className="text-[20px] font-bold text-slate-800 mb-4">Job Description</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </section>

        <section>
          <h2 className="text-[20px] font-bold text-slate-800 mb-4">Essential criteria</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
        </section>

        <section>
          <h2 className="text-[20px] font-bold text-slate-800 mb-4">Desirable criteria</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </section>
      </div>
    </div>
  )
}

function InfoTile({ title, value }: { title: string, value: string }) {
  return (
    <div className="bg-[#E9EEF4] p-4 rounded-sm border-2 border-[#D1D9E2] text-center">
      <p className="text-slate-700 font-bold text-[20px] mb-1">{title}</p>
      <p className="text-gray-500 text-[19px]">{value}</p>
    </div>
  )
}