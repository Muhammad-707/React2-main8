import UserList from "@/components/shared/User/UserList";


export default function Main() {
    return (
        <>
            <div>
                <h1 className="font-bold text-4xl">Latest job</h1>
                <hr className="mt-5 mb-10 border border-gray-300" />
                <div>
                    <UserList/>
                </div>
            </div>
        </>
    )
}
