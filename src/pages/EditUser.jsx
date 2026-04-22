import { useEffect, useState } from "react";
import { getUserById, updateUser } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers,updateUserAsync } from "../redux/slices/userSlice";


const EditUser = () => {
    const { id } = useParams();
    console.log("edit user id.....",id);
    
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {users, loading} = useSelector((state)=>state.users);

    const [form, setForm] = useState({});

    useEffect(()=>{
        if(users.length===0){
            dispatch(fetchUsers());
        }
    },[dispatch,users.length])

    useEffect(() => {
        const user = users.find((u) => 
            (u._id === (id)||(u.id === (id))))
        
        if(user) setForm(user)
    }, [users,id]);

    const [errors, setErrors] = useState({});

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

    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        // await updateUser(id, form);
        dispatch(updateUserAsync({_id:(id), ...form}))
        .unwrap()
        .then(()=>navigate(`/UserDetails/${id}`))
        .catch((err) => console.error(err));
        navigate("/Users");
        // navigate(`/UserDetails/${id}`);
    };
    return (
        <form onSubmit={handleSubmit}>
            {/* {
      "name": "Dheena",
      "email": "Dheena213233@gmail.com",
      "age": "22",
      "company": "mitrahsoft",
      "phone": "7894561235",
      "latitude": "83.587373",
      "longitude": "-74.422497",
      "favoriteFruit": "mango",
      "gender": "male",
      "isActive": "true",
      "id": "EHvQ0PcPbow"
    } */}
            {/* <input value={form.name || ""}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <button>Update</button> */}

            <input placeholder="Name" value={form.name || ""}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />

            <p>{errors.name}</p>

            <input placeholder="Email" value={form.email || ""}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <p>{errors.email}</p>

            <input placeholder="Age" value={form.age || ""}
                onChange={(e) => setForm({ ...form, age: e.target.value })} />

            <p>{errors.age}</p>

            <input placeholder="Company" value={form.company || ""}
                onChange={(e) => setForm({ ...form, company: e.target.value })} />

            <p>{errors.company}</p>

            <input placeholder="Phone" value={form.phone || ""}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} />

            <p>{errors.phone}</p>

            <input placeholder="Latitude" value={form.latitude || ""}
                onChange={(e) => setForm({ ...form, latitude: e.target.value })} />

            <p>{errors.latitude}</p>

            <input placeholder="Longitude" value={form.longitude || ""}
                onChange={(e) => setForm({ ...form, longitude: e.target.value })} />

            <p>{errors.longitude}</p>

            <input placeholder="FavoriteFruit" value={form.favoriteFruit || ""}
                onChange={(e) => setForm({ ...form, favoriteFruit: e.target.value })} />

            <p>{errors.favoriteFruit}</p>

            <input placeholder="isActive" value={form.isActive || ""}
                onChange={(e) => setForm({ ...form, isActive: e.target.value })} />

            <p>{errors.isActive}</p>

            <input placeholder="Gender" value={form.gender || ""}
                onChange={(e) => setForm({ ...form, gender: e.target.value })} />

            <p>{errors.favoriteFruit}</p>

            <button type="submit">Update User</button>
        </form>
    );
};
export default EditUser;