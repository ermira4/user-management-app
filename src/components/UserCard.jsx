import { Link } from "react-router-dom";

export default function UserCard({ user }) {
    return (
        <div className="rounded-xl border border-gray-200/20 br-white/5 p-4 shadow-sm hover:shadow-md transition">
            <div className="mb-2">
                <h3 className="text-lg font-semibold text-white/90">{user.name}</h3>
                <p className="text-gray-300 text-sm">{user.email}</p>
            </div>
         <p className="text-gray-400 text-sm mb-4">
            Company: <span className="text-gray-200">{user.company.name}</span>
         </p>
         <Link 
         to={`/users/${user.id}`} 
         className="inline-block ronded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500">
            
            View Details
         </Link> 
        </div>
    )
}