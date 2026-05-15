import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import AdminTable from './AdminTable';
import AddPage from './AddPage';
import EditPage from './EditPage';

export default function Admin() {
    const dispatch = useDispatch();
    const openEdit = useSelector((state: any) => state.users.openEdit);
    const [isAdding, setIsAdding] = useState(false);

    if (openEdit) {
        return <EditPage />;
    }

    if (isAdding) {
        return <AddPage onCancel={() => setIsAdding(false)} />;
    }

    return (
        <div className="bg-[#F8FAFC] min-h-screen">
            <div className='flex justify-between items-center'>
                <h1 className="font-bold text-4xl text-slate-800 tracking-tight">Job ad admin</h1>
                <Button 
                    onClick={() => setIsAdding(true)}
                    className='bg-[#2196F3] hover:bg-[#1976D2] text-white h-12 px-8 rounded-md shadow-md font-bold uppercase'
                >
                    Create new
                </Button>
            </div>
            
            <hr className="my-8 border-gray-200" />
            
            <AdminTable />
        </div>
    );
}