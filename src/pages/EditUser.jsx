import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, updateUserAsync } from "../redux/slices/userSlice";
import Navbar from "../components/Navbar";

const EditUser = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { users } = useSelector((state) => state.users);
    const [form, setForm] = useState({});
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (users.length === 0) {
            dispatch(fetchUsers());
        }
    }, [dispatch, users.length]);

    useEffect(() => {
        const user = users.find((u) => u._id === id || u.id === id);
        if (user) setForm(user);
    }, [users, id]);

    const validate = () => {
        let err = {};

        if (!form.name || form.name.length < 3)
            err.name = "Name must be at least 3 characters";

        if (!/\S+@\S+\.\S+/.test(form.email))
            err.email = "Invalid email";

        if (form.age < 18)
            err.age = "Age must be above 18";

        if (isNaN(form.latitude) || isNaN(form.longitude))
            err.location = "Invalid coordinates";

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        dispatch(updateUserAsync({ _id: id, ...form }))
            .unwrap()
            .then(() => navigate(`/UserDetails/${id}`))
            .catch((err) => console.error(err));
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <div className="pt-24 max-w-3xl mx-auto px-6">

                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-semibold text-gray-800">
                        Edit User
                    </h1>

                    <button
                        onClick={() => navigate("/users")}
                        className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
                    >
                        ← Back
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow-md rounded-xl p-6 space-y-5"
                >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div>
                            <label className="text-sm text-gray-600">Name</label>
                            <input
                                value={form.name || ""}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                            <p className="text-red-500 text-xs">{errors.name}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Email</label>
                            <input
                                value={form.email || ""}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                            <p className="text-red-500 text-xs">{errors.email}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Age</label>
                            <input
                                value={form.age || ""}
                                onChange={(e) => setForm({ ...form, age: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                            <p className="text-red-500 text-xs">{errors.age}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Company</label>
                            <input
                                value={form.company || ""}
                                onChange={(e) => setForm({ ...form, company: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Phone</label>
                            <input
                                value={form.phone || ""}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Gender</label>
                            <select
                                value={form.gender || ""}
                                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            >
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Status</label>
                            <select
                                value={form.isActive || ""}
                                onChange={(e) => setForm({ ...form, isActive: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            >
                                <option value="">Select</option>
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Favorite Fruit</label>
                            <input
                                value={form.favoriteFruit || ""}
                                onChange={(e) => setForm({ ...form, favoriteFruit: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Latitude</label>
                            <input
                                value={form.latitude || ""}
                                onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Longitude</label>
                            <input
                                value={form.longitude || ""}
                                onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                            />
                        </div>

                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
                        >
                            Update User
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default EditUser;    