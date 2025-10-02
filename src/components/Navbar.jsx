import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-gray-800">
            <div className="max-auto max-w-6xl px-4">
                <div className="flex h-14 items-center justify-between">
                    <Link to="/" className="text-white font-semibold tracking-wide">
                        User Management</Link>

                    <div className="flex gap-2">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-lg text-sm font-medium 
                    ${isActive
                                    ? 'bg-gray-900 text-white'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
                            }
                        >
                            Users
                        </NavLink>

                        <NavLink
                            to="/add"
                            className={({ isActive }) =>
                                `px-3 py-2 rounded-lg text-sm font-medium 
                    ${isActive
                                    ? 'bg-gray-900 text-white'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`
                            }
                        >
                            Add User
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    )
}