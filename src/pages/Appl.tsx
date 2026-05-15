import { Button } from '@/components/ui/button'
import React from 'react'
import AppTable from './AppTable' 

export default function Appl() {
    return (
        <div className="bg-[#F8FAFC] min-h-screen">
            <div className='flex justify-between items-center'>
                <h1 className="font-bold text-[40px] text-slate-800 tracking-tight">Applications</h1>
                <Button className='bg-[#2196F3] hover:bg-[#1E88E5] text-white h-[52px] px-8 rounded-lg text-lg font-medium shadow-md transition-all'>
                    Create new
                </Button>
            </div>
            <hr className="my-8 border-gray-200" />
            <div className="mt-4">
                <AppTable />
            </div>
        </div>
    )
}