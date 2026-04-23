import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUserAsync } from "../redux/slices/userSlice";
import Navbar from "../components/Navbar";

const AddUser = () => {

    const [form, setForm] = useState({
        name: "",
        email: "",
        gender: "",
        isActive: "",
        age: "",
        company: "",
        phone: "",
        latitude: "",
        longitude: "",
        favoriteFruit: ""
    });

    const [errors, setErrors] = useState({});

    const dispatch = useDispatch();
    const navigate = useNavigate();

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

        dispatch(addUserAsync(form));
        navigate("/Users");
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <div className="pt-24 max-w-3xl mx-auto px-6">

                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-800">
                        Add New User
                    </h1>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow-md rounded-xl p-6 space-y-5"
                >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div>
                            <label className="text-sm text-gray-600">Name</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                            <p className="text-red-500 text-xs">{errors.name}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Email</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                            <p className="text-red-500 text-xs">{errors.email}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Age</label>
                            <input
                                type="number"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, age: e.target.value })}
                            />
                            <p className="text-red-500 text-xs">{errors.age}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Company</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, company: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Phone</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Gender</label>
                            <select
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                            >
                                <option value="">Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Status</label>
                            <select
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, isActive: e.target.value })}
                            >
                                <option value="">Select</option>
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Favorite Fruit</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, favoriteFruit: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Latitude</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Longitude</label>
                            <input
                                type="text"
                                className="w-full mt-1 border rounded-lg px-3 py-2"
                                onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                            />
                        </div>

                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                        >
                            Add User
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddUser;