import { useEffect, useState } from "react";
import { fetchUsers } from "../lib/api";;
import UserCard from "../components/UserCard";

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [status, setSstatus] = useState("idle");

    useEffect(() => {
        let ignore = false;
        async function load() {
            try {
                setSstatus("loading");
                const data = await fetchUsers();
                if (!ignore) {
                    setUsers(data);
                    setSstatus("success");
                }
            } catch (e) {
                console.error(e);
                setStatus("error");
            }
        }
        load();
        return () => { ignore = true; }
    }, []);

    if (status === "loading") {
        return (
            <div className="mx-auto max-w-6xl p-4">
                <div className="text-gray-300">Loading users...</div>
            </div>
        )
    }

    if (status === "error") {
        return (
            <div className="mx-auto max-w-6xl p-4">
                <div className="text-red-500">Faild to load users. Try again.</div>
            </div>
        )
    }       
    
    return (
        <div className="mx-auto max-w-6xl p-4">
            <h1 className="text-2xl font-bold text-white mb-4">Users</h1>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {users.map(user => (
                    <UserCard key={user.id} user={user} />
                )       
        )
    }
    </div>
        </div>
        )
    }
