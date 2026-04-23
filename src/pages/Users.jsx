import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/slices/userSlice";
import UserCard from "../components/UserCard";
import { useNavigate } from "react-router-dom";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { setFilter, setSort } from "../redux/slices/filterSlice";
import Navbar from "../components/Navbar";

const Users = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const users = useSelector((state) => state.users.users);
    const { searchQuery, gender, company, sortBy, ageRange, active, fruit } =
        useSelector((state) => state.filters);

    const [page, setPage] = useState(1);
    const [sortOption, setSortOption] = useState("");

    const productPerPage = 6;

    const totalPages = Math.ceil(users.length / productPerPage);
    const start = (page - 1) * productPerPage;
    let pageData = users.slice(start, start + productPerPage);

    if (searchQuery) {
        pageData = pageData.filter(user =>
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.company.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (gender && gender !== "all") {
        pageData = pageData.filter(user =>
            user.gender.toLowerCase() === gender.toLowerCase()
        );
    }

    if (company && company !== "all") {
        pageData = pageData.filter(user =>
            user.company.toLowerCase() === company.toLowerCase()
        );
    }

    if (ageRange) {
        const [min, max] = ageRange.split("-").map(Number);
        pageData = pageData.filter(user =>
            user.age >= min && user.age <= max
        );
    }

    if (active && active !== "all") {
        pageData = pageData.filter(user =>
            user.isActive.toString() === active
        );
    }

    if (fruit && fruit !== "all") {
        pageData = pageData.filter(user =>
            user.favoriteFruit.toLowerCase() === fruit.toLowerCase()
        );
    }

    if (sortBy) {
        const [key, order] = sortBy.split("-");
        pageData.sort((a, b) => {
            let A = a[key];
            let B = b[key];

            if (typeof A === "string") A = A.toLowerCase();
            if (typeof B === "string") B = B.toLowerCase();

            if (A < B) return order === "asc" ? -1 : 1;
            if (A > B) return order === "asc" ? 1 : -1;
            return 0;
        });
    }

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);

    const handleAddUser = () => {
        navigate("/addUser");
    };

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <div className="pt-24 px-6 max-w-7xl mx-auto">

                <div className="flex justify-between mb-6">
                    <h1 className="text-2xl font-bold">Users List</h1>

                    <button
                        onClick={handleAddUser}
                        className="bg-blue-500 text-white px-5 py-2 rounded-lg"
                    >
                        + Add User
                    </button>
                </div>

                <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div className="w-full md:w-1/2">
                        <SearchBar />
                    </div>

                    <div className="w-full md:w-auto">
                        <select
                            value={sortOption}
                            onChange={(e) => {
                                setSortOption(e.target.value);
                                dispatch(setSort(e.target.value));
                            }}
                            className="w-full md:w-48 border border-gray-300 bg-white px-4 py-2 rounded-lg shadow-sm 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition"
                        >
                            <option value="">Sort</option>
                            <option value="name-asc">Name A-Z</option>
                            <option value="name-desc">Name Z-A</option>
                            <option value="age-asc">Age Low-High</option>
                            <option value="age-desc">Age High-Low</option>
                        </select>
                    </div>

                </div>

                <div className="bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-2 md:grid-cols-5 gap-4">

                    <select onChange={(e) => dispatch(setFilter({ key: "gender", value: e.target.value }))}>
                        <option value="all">Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "company", value: e.target.value }))}>
                        <option value="all">Company</option>
                        <option value="SCENTRIC">SCENTRIC</option>
                        <option value="EARBANG">EARBANG</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "ageRange", value: e.target.value }))}>
                        <option value="">Age</option>
                        <option value="20-29">20-29</option>
                        <option value="30-39">30-39</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "active", value: e.target.value }))}>
                        <option value="all">Status</option>
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "fruit", value: e.target.value }))}>
                        <option value="all">Fruit</option>
                        <option value="apple">Apple</option>
                        <option value="banana">Banana</option>
                    </select>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pageData.map((user) => (
                        <UserCard key={user.id} user={user} />
                    ))}
                </div>

                <div className="mt-8 flex justify-center">
                    <Pagination page={page} setPage={setPage} totalPages={totalPages} />
                </div>

            </div>
        </div>
    );
};

export default Users;