// import { useState, useMemo } from "react";
// import { useDebounce } from "../hooks/useDebounce";


// export default function SearchBar(props) {

//     console.log("sssssssssssssss",props);
    

//     return (
//         <div style={{ padding: "20px"}}>
//             <h2>Search Users</h2>

//             <input
//                 type="text"
//                 placeholder="Search Products..."
//                 value={props.search}
//                 onChange={(e) => props.setSearch(e.target.value)}
                

//                 style={{
//                     padding: "8px",
//                     width: "250px",
//                     marginBottom: "15px",
//                     border: "1px solid #ccc",
//                     borderRadius: "4px",
//                 }}
//             />
//         </div>
//     );
// }


import { useDispatch,useSelector } from "react-redux";
// import { filterUsers } from "../redux/slices/filterSlice";
import { setSearch,setFilter } from "../redux/slices/filterSlice";
// import { useDebounce } from "../hooks/useDebounce";



export default function SearchBar() {

    // const { users, loading } = useSelector(
    //     (state) => state.users
    // );
    // const dispatch = useDispatch();

    const dispatch = useDispatch();
    // const search = useSelector((state) => state.filters.search);
    
    const handleSearch=(e)=>{
        dispatch(setSearch(e.target.value))
    }
    
    

    //   const filters = useSelector((state) => state.filters);

    //   console.log("filters.....",filters);
      

    

    return (
        <div style={{ padding: "20px"}}>
            <h2>Search Users</h2>

            <input
                type="text"
                placeholder="Search Products..."
                // value={search}
                // onChange={(e) => dispatch(setSearch(e.target.value))}
                onChange={handleSearch}
                

                style={{
                    padding: "8px",
                    width: "250px",
                    marginBottom: "15px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                }}
            />
        </div>
    );
}

