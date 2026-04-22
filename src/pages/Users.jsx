// import { useEffect, useState } from "react";
// import { getUsers, deleteUser } from "../services/api";
// import UserCard from "../components/UserCard";
// import SearchBar from "../components/SearchBar";
// import { useDebounce } from "../hooks/useDebounce";
// import Pagination from "../components/Pagination";
// import { useNavigate } from "react-router-dom";

// import { useDispatch, useSelector } from "react-redux";
// import { loginSuccess } from "../redux/slices/authSlice";
// // import { fetchUsersStart, fetchUsersSuccess, fetchUsersFailure } from "../redux/slices/userSlice";

// // const dispatch = useDispatch();
// // const { users, loading } = useSelector(state => state, users);



// const Users = () => {
//     const [users, setUsers] = useState([]);
//     const [search, setSearch] = useState('')
//     const [page, setPage] = useState(1)

//     const [sortOption, setSortOption] = useState("");
//     const navigate = useNavigate();


//     const [filters, setFilters] = useState({
//         gender: "",
//         company: "",
//         ageRange: "",
//         active: "",
//         fruit: "",
//     });

//     const debouncedQuery = useDebounce(search, 500);
//     const fetchUsers = async () => {
//         const data = await getUsers();
//         setUsers(data);
//     };

//     useEffect(() => {
//         // const fetchUsersData = async () => {
//         //     dispatch(fetchUsersStart());
//         //     try {
//         //         const res = await api.get("/users");
//         //         dispatch(fetchUsersSuccess(res.data));
//         //     } catch (err) {
//         //         dispatch(fetchUsersFailure(err.message));
//         //     }
//         // };
//         // fetchUsersData();
//         fetchUsers();
//     }, []);

//     const filteredUserData = users.filter((userData) =>
//         userData.name.toLowerCase().includes(debouncedQuery.toLowerCase())
//         || userData.email.toLowerCase().includes(debouncedQuery.toLowerCase())
//         || userData.company.toLowerCase().includes(debouncedQuery.toLowerCase())
//     )

//     const productPerPage = 6;
//     const totalPages = Math.ceil(filteredUserData.length / productPerPage)
//     const start = (page - 1) * productPerPage
//     const pageProducts = filteredUserData.slice(start, start + productPerPage)

//     const sortedUsers = pageProducts.sort((a, b) => {
//         const [key, order] = sortOption.split("-");
//         let valueA = a[key];
//         let valueB = b[key];
//         if (typeof valueA === "string") valueA = valueA.toLowerCase();
//         if (typeof valueB === "string") valueB = valueB.toLowerCase();
//         if (valueA < valueB) return order === "asc" ? -1 : 1;
//         if (valueA > valueB) return order === "asc" ? 1 : -1;
//         return 0;
//     });

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFilters((prev) => ({ ...prev, [name]: value }));
//     };

//     const filteredData = sortedUsers.filter((item) => {
//         return (
//             ((item.gender.toLowerCase() === filters.gender.toLowerCase() || filters.gender === '') ? true : false) &&
//             ((item.company.toLowerCase() === filters.company.toLowerCase() || filters.company === '') ? true : false) &&
//             ((item.isActive.toString() === (filters.active) || filters.active === '') ? true : false) &&
//             ((item.favoriteFruit === filters.fruit || filters.fruit === '') ? true : false) &&
//             (filters.ageRange ? (() => {

//                 const [min, max] = filters.ageRange.split("-").map(Number);
//                 return item.age >= min && item.age <= max;

//             })() : true)
//         );
//     });



//     const gridStyle = {
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//         gap: '20px',
//         padding: '20px',
//     }
//     function handleAddUser() {
//         navigate("/addUser");
//     }


//     return (
//         <div >
//             <h2>Users List</h2>

//             <SearchBar search={search} setSearch={setSearch} />

//             <div>
//                 <div>
//                     Sorting
//                 </div>

//                 <select
//                     value={sortOption}
//                     onChange={(e) => setSortOption(e.target.value)}
//                     style={{ marginBottom: "20px", padding: "5px" }}
//                 >
//                     <option>Select a option</option>
//                     <option value="name-asc">Name (Ascending)</option>
//                     <option value="name-desc">Name (Decending)</option>
//                     <option value="age-asc">Age (Ascending)</option>
//                     <option value="age-desc">Age (Decending)</option>
//                     <option value="company-asc">Company (Ascending)</option>
//                     <option value="company-desc">Company (Decending)</option>
//                 </select>


//                 <h2>Filter Users</h2>

//                 <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
//                     <select name="gender" value={filters.gender} onChange={handleChange}>
//                         <option value="">All Genders</option>
//                         <option value="Male">Male</option>
//                         <option value="Female">Female</option>
//                     </select>

//                     <select name="company" value={filters.company} onChange={handleChange}>
//                         <option value="">All Companies</option>
//                         <option value="SCENTRIC">SCENTRIC</option>
//                         <option value="EARBANG">EARBANG</option>
//                         <option value="TWIIST">TWIIST</option>
//                         <option value="KINETICUT">KINETICUT</option>
//                         <option value="LIMOZEN">LIMOZEN</option>
//                     </select>

//                     <select name="ageRange" value={filters.ageRange} onChange={handleChange}>
//                         <option value="">All Ages</option>
//                         <option value="20-29">20-29</option>
//                         <option value="30-39">30-39</option>
//                         <option value="40-49">40-49</option>
//                     </select>

//                     <select name="active" value={filters.active} onChange={handleChange}>
//                         <option value="">All Status</option>
//                         <option value="true">Active</option>
//                         <option value="false">Inactive</option>
//                     </select>

//                     <select name="fruit" value={filters.fruit} onChange={handleChange}>
//                         <option value="">All Fruits</option>
//                         <option value="apple">Apple</option>
//                         <option value="banana">Banana</option>
//                         <option value="strawberry">Strawberry</option>

//                     </select>
//                 </div>

//                 <div>
//                     <button onClick={handleAddUser}>Add User</button>
//                 </div>
//             </div>

//             <div style={gridStyle}>

//                 {filteredData.map((user) =>
//                     <UserCard key={user._id} user={user} fetchUsers={fetchUsers} />
//                 )}
//             </div>

//             <Pagination page={page} setPage={setPage} totalPages={totalPages} />

//         </div>
//     );
// };

// export default Users;


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/slices/userSlice";
import UserCard from "../components/UserCard";
import { useNavigate } from "react-router-dom";
import Pagination from "../components/Pagination";
 import { useState } from "react";
import SearchBar from "../components/SearchBar";
import { useDebounce } from "../hooks/useDebounce";
import { setFilter, setSearch, setSort } from "../redux/slices/filterSlice";
import { selectFilteredUsers } from "../redux/slices/selector";



const Users = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const users = useSelector(
        // (state) => state.users
        selectFilteredUsers
    );
    const [page, setPage] = useState(1)
    const [sortOption, setSortOption] = useState("");

   

        const [filters, setFilters] = useState({
        gender: "",
        company: "",
        ageRange: "",
        active: "",
        fruit: "",
    });

     const dispatched = useDispatch();
  const search = useSelector((state) => state.filters.search);

  const usersData = useSelector((state) => state.users.filteredUsers);

    useEffect(() => {
        dispatch(fetchUsers());

    }, []);
    // if (loading) return <p>Loading...</p>;

    function handleAddUser() {
        navigate("/addUser");
    }

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        padding: '20px',
    }
    const productPerPage = 6;
    const totalPages = Math.ceil(users.length / productPerPage)
    const start = (page - 1) * productPerPage
    const pageProducts = users.slice(start, start + productPerPage)


    const sortedUsers = pageProducts.sort((a, b) => {
        const [key, order] = sortOption.split("-");
        let valueA = a[key];
        let valueB = b[key];
        if (typeof valueA === "string") valueA = valueA.toLowerCase();
        if (typeof valueB === "string") valueB = valueB.toLowerCase();
        if (valueA < valueB) return order === "asc" ? -1 : 1;
        if (valueA > valueB) return order === "asc" ? 1 : -1;
        return 0;
    });

         const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

        const filteredData = sortedUsers.filter((item) => {
        return (
            ((item.gender.toLowerCase() === filters.gender.toLowerCase() || filters.gender === '') ? true : false) &&
            ((item.company.toLowerCase() === filters.company.toLowerCase() || filters.company === '') ? true : false) &&
            ((item.isActive.toString() === (filters.active) || filters.active === '') ? true : false) &&
            ((item.favoriteFruit === filters.fruit || filters.fruit === '') ? true : false) &&
            (filters.ageRange ? (() => {

                const [min, max] = filters.ageRange.split("-").map(Number);
                return item.age >= min && item.age <= max;

            })() : true)
        );
    });


    return (
        <div>
            <h2>Users List</h2>
            <SearchBar />
            <div>
                 <div>
                     Sorting
                 </div>

                <select
                    value={sortOption}
                    onChange={(e) => dispatch(setSort(e.target.value))}
                    style={{ marginBottom: "20px", padding: "5px" }}
                >
                    <option value='all'>Select a option</option>
                    <option value="name-asc">Name (Ascending)</option>
                    <option value="name-desc">Name (Decending)</option>
                    <option value="age-asc">Age (Ascending)</option>
                    <option value="age-desc">Age (Decending)</option>
                    <option value="company-asc">Company (Ascending)</option>
                    <option value="company-desc">Company (Decending)</option>
                </select>


                <h2>Filter Users</h2>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <select name="gender" value={filters} onChange={(e)=>dispatch(setFilter({key:"gender",value:e.target.value}))}>
                        <option value="all">All Genders</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>

                    <select name="company" value={filters} onChange={(e)=>dispatch(setFilter({key:"company",value:e.target.value}))}>
                        <option value="all">All Companies</option>
                        <option value="SCENTRIC">SCENTRIC</option>
                        <option value="EARBANG">EARBANG</option>
                        <option value="TWIIST">TWIIST</option>
                        <option value="KINETICUT">KINETICUT</option>
                        <option value="LIMOZEN">LIMOZEN</option>
                    </select>

                    <select name="ageRange" value={filters} onChange={(e)=>dispatch(setFilter({key:"ageRange",value:e.target.value}))}>
                        <option value="">All Ages</option>
                        <option value="20-29">20-29</option>
                        <option value="30-39">30-39</option>
                        <option value="40-49">40-49</option>
                    </select>

                    <select name="active" value={filters.active} onChange={handleChange}>
                        <option value="">All Status</option>
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                    </select>

                    <select name="fruit" value={filters.fruit} onChange={handleChange}>
                        <option value="">All Fruits</option>
                        <option value="apple">Apple</option>
                        <option value="banana">Banana</option>
                        <option value="strawberry">Strawberry</option>

                    </select>
                </div>
                </div>

            <div>
                <button onClick={handleAddUser}>Add User</button>
            </div>


            <div style={gridStyle}>
                {pageProducts.map((user) => <UserCard key={user.id} user={user} />)}
            </div>
            <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </div>
    )

};

export default Users;