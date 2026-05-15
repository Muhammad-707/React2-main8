import React, { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Edit2, Trash } from 'lucide-react';
import { deleteUser, setOpenEdit, setSelectUser } from '../reducer/UserSlice';

export default function AdminTable() {
    const dispatch = useDispatch();
    const users = useSelector((state: any) => state.users.users);
    const [search, setSearch] = useState('');

    const filteredData = useMemo(() => {
        return users.filter((item: any) => 
            item.name2.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase())
        );
    }, [users, search]);

    const handleEdit = (id: number) => {
        dispatch(setSelectUser(id));
        dispatch(setOpenEdit(true));
    };

    return (
        <div className="space-y-6">
            <div className="relative w-full max-w-[400px]">
                <span className="absolute -top-2.5 left-3 z-10 bg-[#F8FAFC] px-1 text-[12px] text-gray-500">Search</span>
                <Input placeholder="Name, email, etc..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-[56px] border-gray-300 bg-transparent" />
            </div>

            <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
                <table className="w-[100%] text-left border-collapse">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="p-4 font-semibold text-gray-600">Title</th>
                            <th className="p-4 font-semibold text-gray-600">Category</th>
                            <th className="p-4 font-semibold text-gray-600">Level</th>
                            <th className="p-4 font-semibold text-gray-600">Location</th>
                            <th className="p-4 font-semibold text-gray-600">Phone number</th>
                            <th className="p-4 font-semibold text-gray-600">Application</th>
                            <th className="p-4 font-semibold text-gray-600">Closing</th>
                            <th className="p-4 font-semibold text-gray-600">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((item: any) => (
                            <tr key={item.id} className="border-b hover:bg-gray-50">
                                <td className="p-4 font-medium">{item.name2}</td>
                                <td className="p-4">{item.category}</td>
                                <td className="p-4">{item.level}</td>
                                <td className="p-4">{item.city2 || 'Dushanbe'}</td>
                                <td className="p-4">{item.phone || '558700900'}</td>
                                <td className="p-4"><p className='bg-gray-100 text-center py-2 rounded-full text-sm'>{item.name}</p></td>
                                <td className="p-4">{item.date}</td>
                                <td className="p-4 flex gap-2">
                                    <Button variant="outline" size="sm" onClick={() => handleEdit(item.id)} className="text-blue-500 border-none hover:bg-blue-50">
                                        <Edit2 size={14} className="mr-1" />
                                    </Button>
                                    <Button variant="ghost" size="sm" onClick={() => dispatch(deleteUser(item.id))} className="text-red-500 hover:bg-red-50 hover:text-red-600">
                                        <Trash size={14} />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}