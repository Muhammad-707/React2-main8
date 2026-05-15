import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AppTable() {
    const users = useSelector((state: any) => state.users.users);
    const [search, setSearch] = useState('');

    const filteredData = useMemo(() => {
        return users.filter((item: any) => 
            item.name.toLowerCase().includes(search.toLowerCase()) ||
            item.email.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search]);

    return (
        <div className="space-y-8">
            <div className="relative w-full max-w-[420px]">
                <label className="absolute -top-3 left-4 z-10 bg-[#F8FAFC] px-2 text-[14px] font-semibold text-gray-500">
                    Search
                </label>
                <Input 
                    placeholder="Name, email, etc..." 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-[64px] border-gray-300 bg-transparent rounded-lg text-[18px] focus-visible:ring-0 focus:border-blue-500 transition-all"
                />
            </div>

            <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                <table className="w-[100%] text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="p-5 font-bold text-gray-700">User</th>
                            <th className="p-5 font-bold text-gray-700">Email</th>
                            <th className="p-5 font-bold text-gray-700">Location</th>
                            <th className="p-5 font-bold text-gray-700">Phone number</th>
                            <th className="p-5 font-bold text-gray-700">Response</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredData.map((item: any) => (
                            <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-5 flex items-center gap-4">
                                    <Avatar className="h-12 w-12 border border-gray-100">
                                        <AvatarImage src={item.img} />
                                        <AvatarFallback className="bg-purple-100 text-purple-700 font-bold">
                                            {item.name[0]}
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className="font-semibold text-slate-800 text-[17px]">{item.name}</span>
                                </td>
                                <td className="p-5 text-slate-600 text-[16px]">{item.email}</td>
                                <td className="p-5 text-slate-600 text-[16px]">{item.city}</td>
                                <td className="p-5 text-slate-600 text-[16px]">{item.phone}</td>
                                <td className="p-5">
                                    <span className="bg-gray-100 px-5 py-2 rounded-full text-sm font-bold text-gray-600">
                                        {item.category}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredData.length === 0 && (
                    <div className="p-10 text-center text-gray-400 text-lg">No applications found</div>
                )}
            </div>
        </div>
    );
}