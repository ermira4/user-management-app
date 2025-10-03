import { useEffect, useState, useMemo }   from "react";
import { fetchUsers } from "../lib/api";;
import UserCard from "../components/UserCard";
import { getExtraUsers } from "../lib/localUsers";

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [status, setStatus] = useState("idle");
    const [query, setQuery] = useState("");

    useEffect(() => {
        let ignore = false;
        async function load() {
            try {
                setStatus("loading");
                const [apiUsers, extra] = await Promise.all([fetchUsers(), Promise.resolve(getExtraUsers())]);
                if (!ignore) {
                    setUsers([...extra, ...apiUsers]);
                    setStatus("success");
                }
            } catch (e) {
                console.error(e);
                if (!ignore)
                setStatus("error");
            }
        }
        load();
        return () => { ignore = true; }
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return users;
        return users.filter(u => 
            u.name.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q)
        )
    }, [query, users]);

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
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-beween">
                <h1 className="text-2xl font-bold text-white">Users</h1>

                <div className="flex items-center gap-2">
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search by name or email..."
                        className="w-full sm:w-80 rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white placeholder-gray-400 focus:outline-none focs:ring-2 focus:ring-indigo-500" />
                    {query && (
                        <button
                            onClick={()=> setQuery("")}
                            className="rounded-lg border border-gray-700 bg gray-800 px-3 py-2 text-sm text-gray-200 hover:bg-gray-700"
                    title="Clear">Clear</button>
                )}
            </div>
        </div>
        {filtered.length === 0 ? (
            <div className="rounded-xl border border-gray-700 p-6 text-center text-gray-300">
                No users match your search.
        </div>
        ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((u)=> (
                    <UserCard key={u.id} user={u} />
                ))}
                
            </div>
        )}
        </div>

    )
}
