import { useDispatch,useSelector } from "react-redux";
import { setSearch,setFilter } from "../redux/slices/filterSlice";

export default function SearchBar() {

    const dispatch = useDispatch();    
    const handleSearch=(e)=>{
        dispatch(setSearch(e.target.value))
    }

    return (
        <div style={{ padding: "20px"}}>
            <h2>Search Users</h2>

            <input
                type="text"
                placeholder="Search Products..."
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

