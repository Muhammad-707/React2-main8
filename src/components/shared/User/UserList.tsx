import React, { useMemo } from 'react'
import { useSelector } from 'react-redux'
import UserItem from './UserItem';

interface UserListProps {
    categoryFilter?: string;
    levelFilter?: string;
}

export default function UserList({ categoryFilter = "all", levelFilter = "all" }: UserListProps) {
    const users = useSelector((state: any) => state.users.users);

    const filteredUsers = useMemo(() => {
        if (!Array.isArray(users)) return [];
        
        return users.filter((item: any) => {
            const matchCategory = categoryFilter === "all" || item.category === categoryFilter;
            const matchLevel = levelFilter === "all" || item.level === levelFilter;
            return matchCategory && matchLevel;
        });
    }, [users, categoryFilter, levelFilter]);

    const userList = useMemo(() => {
        return filteredUsers.map((item: any) => (
            <UserItem key={item.id} item={item} />
        ))
    }, [filteredUsers]);

    return (
        <div className="p-0">             
            <div className="flex flex-wrap gap-10">
                {filteredUsers.length > 0 ? (
                    userList 
                ) : (
                    <h1 className="col-span-2 text-center py-10 text-gray-400">
                        No Jobs Found
                    </h1>
                )}
            </div>
        </div>
    )
}