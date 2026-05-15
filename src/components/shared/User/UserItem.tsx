import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Link } from 'react-router-dom';

interface UserItemProps {
    item: {
        id: number;
        name2: string;
        category: string;
        level: string;
        city2: string;
    }
}

export default function UserItem({ item }: UserItemProps) {
    return (
        <Card className="relative w-[480px] p-6 border-none shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] rounded-xl bg-white">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-[28px] font-semibold text-slate-800 leading-tight">
                        {item.name2}
                    </h3>
                    <p className="text-[14px] text-gray-400 mt-1">
                        {item.category}
                    </p>
                </div>
                <Badge
                    className="bg-[#BFDBFE] text-[#1E40AF] hover:bg-[#BFDBFE] border-none rounded-full px-6 py-4 text-[12px] font-medium"
                >
                    {item.level}
                </Badge>
            </div>
            <div className="flex justify-between items-end mt-2">
                <Link to={`/MainInfo/${item.id}`}>
                    <Button
                        className="bg-[#2196F3] hover:bg-[#1E88E5] text-white rounded-md px-6 py-3 h-auto text-[14px] font-bold uppercase tracking-wider shadow-sm">
                        SEE MORE
                    </Button>
                </Link>
                <span className="text-[14px] text-slate-600 font-medium pb-1">
                    {item.city2}
                </span>
            </div>
        </Card>
    )
}