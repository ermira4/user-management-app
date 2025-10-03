import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchUserById } from "../lib/api";
import { findExtraUserById } from "../lib/localUsers";

export default function UserDetailsPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        let ignore = false;
        async function load() {
            try {
                setStatus("loading");
               const isLocal = String(id).startsWith("local-") || Number.isNaN(Number(id));
                if (isLocal) {
                    const u = findExtraUserById(id);
                    if (!ignore) {
                        if (u) {
                            setUser(u);
                            setStatus("success");
                        } else {
                            setStatus("error");
                        }
                  
                }
            } else {
                const data = await fetchUserById(id);
                if (!ignore) {
                    setUser(data);
                    setStatus("success");
            }
            }
        } catch (e) {
            console.error(e);
            if (!ignore)
            setStatus("error");
        }
            }
        load();
        return () => { ignore = true; }
    }, [id]);

    if (status === "loading") {
        return (
            <div className="mx-auto max-w-6xl p-4">
                <button
                onClick={() => navigate(-1)}
                className="mb-4 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:bg-gray-700">
                    &larr; Back
                </button>
                <div className="text-gray-300">Loading user...</div>
            </div>
        )
    }
    if (status === "error"|| !user) {
        return (
            <div className="mx-auto max-w-6xl p-4">
                <button
                onClick={() => navigate(-1)}
                className="mb-4 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:bg-gray-700">
                    &larr; Back
                </button>
                <div className="text-red-400">Faild to load user.</div>
            </div>
        )
    }

    const websiteUrl =
    user.website?.startsWith("http") ? user.website : `http://${user.website}`;

    return (
        <div className="mx-auto max-w-6xl p-4">
            <button
                onClick={() => navigate(-1)}
                className="mb-4 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-200 hover:bg-gray-700">
                &larr; Back
            </button>
            <div className="rounded-2xl border border-gray-700 bg-white/5 p-6">
              <h1 className="text-2xl font-bold text-white mb-1">
                {user.name}
              </h1>
              <p className="text-gray-300 mb-4">{user.username}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <Item label="Email">
                        <a href={`mailto:${user.email}`} className="text-indigo-400 hover:underline">
                            {user.email}
                        </a>
                    </Item>

                    <Item label="Phone">
                        <span className="text-gray-200">{user.phone || "-"}</span>
                    </Item>

                    <Item label="Website">
                        {websiteUrl ? (
                        <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-400 hover:underline">
                            {user.website}
                        </a>
                        ) : (
                            <span className="text-gray-400">-</span>
                        )}
                    </Item>

                    <Item label="Company">
                        <span className="text-gray-200">{user.company?.name || "-"}</span>
                        {user.company?.catchPhrase && (
                            <div className="text-gray-400 text-sm">"{user.company.catchPhrase}"</div>
                        )}
                    </Item>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-white mb-2">Address</h2>
                    <div className="rounded-xl border border-gray-700 p-4">
                        <Line>{user.address?.street} {user.address?.suite}</Line>
                        <Line>{user.address?.city}, {user.address?.zipcode}</Line>
                        {user.address?.geo && (
                            <Line>Geo: {user.address.geo.lat}, {user.address.geo.lng}</Line>
                        )}
                    </div>
                </div>
              </div>
                 
                 <div className="mt-6">
                    <Link
                    to="/"
                    className="inline-block rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500">
                       Back to list 
                    </Link>
                 </div>
        </div>
    </div>
    )
}

function Item({ label, children }) {
    return (
        <div>
            <div className="text-gray-400 text-sm">{label}</div>
            <div className="text-base">{children}</div>
        </div>
    )
}
function Line({ children }) {
    return (
        <div className="text-gray-200 text-sm leading-relaxed">{children}</div>
    )
}