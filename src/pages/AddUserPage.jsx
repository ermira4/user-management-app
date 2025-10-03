import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addExtraUser } from "../lib/localUsers";

const initial = {
    name: "",
    email: "",
    phone: "",
    website: "",
    company: "",
    street: "",
    suite: "",
    coty: "",
    zipcode: "",
};

export default function AddUserPage() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      e.email = "Email is invalid";
    }
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).lenght > 0 ) return;

    const id = `local-${Date.now()}`;
    const newUser = {
      id,
      name: form.name.trim(),
      username: form.name.trim().split(" ")[0]?.toLowerCase() || form.name.trim().toLowerCase(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      website: form.website.trim(),
      company: { name: form.company.trim() },
      address: {
        street: form.street.trim(),
        suite: form.suite.trim(),
        city: form.city.trim(),
        zipcode: form.zipcode.trim(),
        geo: null,
      },
    };

    addExtraUser(newUser);
    navigate("/");
            }

            return (
              <div className="mx-auto max-w-3xl p-4">
                <h1 className="mb-4 text-2xl font-bold text-white">Add User</h1>

                <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-700 bg-white/5 p-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name *" error={errors.name}>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="e.g. John Doe"/>
                  </Field>
                  <Field label="Email *" error={errors.email}>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="jane@example.com"/>
                  </Field>
                  <Field label="Phone">
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="+383 44 000 000"/>
                  </Field>
                  <Field label="Website">
                    <input
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="example.com"/>
                  </Field>
                  <Field label="Company">
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Company Inc."/>
                  </Field>
                  <Field label="Street">
                    <input
                      name="street"
                      value={form.street}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="123 Main St."/>
                  </Field>
                  <Field label="Suite">
                    <input
                      name="suite"
                      value={form.suite}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Apt. 4B"/>
                  </Field>
                  <Field label="City">
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Prishtina"/>
                  </Field>
                  <Field label="Zipcode">
                    <input
                      name="zipcode"
                      value={form.zipcode}
                      onChange={handleChange}
                      className="w-full rounded-lg bg-gray-900/70 border border-gray-700 px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="10000"/>
                  </Field>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                    >Save</button>
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-gray-200 hover:bg-gray-700"
                    >
                    Cancel
                    </button>
                </div>
                </form>
              </div>
            )
  }
     
  function Field({ label, error, children }) {
    return (
      <label className="block">
        <div className="mb-1 text-gray-300 text-sm">{label}</div>
        {children}
        {error && <div className="mt-1 text-xs text-red-500">{error}</div>}

      </label>
    )
  }