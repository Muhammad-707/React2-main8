import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import UserList from "@/components/shared/User/UserList";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function Job() {
    const allUsers = useSelector((state: any) => state.users.users);

    const [category, setCategory] = useState<string>("all");
    const [level, setLevel] = useState<string>("all");

    const categories = useMemo(() =>
        Array.from(new Set(allUsers.map((u: any) => u.category))),
        [allUsers]);

    const levels = useMemo(() =>
        Array.from(new Set(allUsers.map((u: any) => u.level))),
        [allUsers]);

    return (
        <div className="bg-[#F8FAFC] min-h-screen font-sans">
            <h1 className="font-bold text-[40px] text-slate-800 mb-2">Job ads</h1>
            <hr className="mb-10 border-gray-200" />
            <div className="flex flex-col gap-10">
                <div className="flex flex-row gap-8 items-start">
                    <div className="relative w-full max-w-[350px]">
                        <label className="absolute -top-3 left-5 z-20 bg-[#F8FAFC] px-2 text-[14px] font-bold text-gray-500 uppercase tracking-tight">
                            Category
                        </label>
                        <Select onValueChange={setCategory} defaultValue="all">
                            <SelectTrigger
                                style={{ height: '50px' }}
                                className="w-full border-gray-300 rounded-xl focus:ring-0 focus:border-blue-500 bg-transparent text-[20px] text-slate-700 px-6 shadow-sm flex items-center"
                            >
                                <SelectValue placeholder="Choose an option" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gray-200 shadow-xl rounded-xl">
                                <SelectItem value="all" className="py-3 text-[18px]">All Categories</SelectItem>
                                {categories.map((cat: any) => (
                                    <SelectItem key={cat} value={cat} className="py-3 text-[18px]">{cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="relative w-full max-w-[350px]">
                        <label className="absolute -top-3 left-5 z-20 bg-[#F8FAFC] px-2 text-[14px] font-bold text-gray-500 uppercase tracking-tight">
                            Experience level
                        </label>
                        <Select onValueChange={setLevel} defaultValue="all">
                            <SelectTrigger
                                style={{ height: '50px' }}
                                className="w-full border-gray-300 rounded-xl focus:ring-0 focus:border-blue-500 bg-transparent text-[20px] text-slate-700 px-6 shadow-sm flex items-center"
                            >
                                <SelectValue placeholder="Choose an option" />
                            </SelectTrigger>
                            <SelectContent className="bg-white border-gray-200 shadow-xl rounded-xl">
                                <SelectItem value="all" className="py-3 text-[18px]">All Levels</SelectItem>
                                {levels.map((lvl: any) => (
                                    <SelectItem key={lvl} value={lvl} className="py-3 text-[18px]">{lvl}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                </div>

                <div className="mt-4">
                    <UserList categoryFilter={category} levelFilter={level} />
                </div>
            </div>
        </div>
    );
}