import { useState } from "react";
// import { addUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUserAsync } from "../redux/slices/userSlice";
// import { getUsers } from "../services/api";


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
    const dispatch = useDispatch();
    const navigate = useNavigate();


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
    // const handleSubmit = async (e) => {
    //     e.preventDefault();
    //     if (!validate()) return;

    //     try{
    //         const response = await getUsers.post("/users",form)
    //         dispatch(addUser(response.data))
    //          navigate("/Users");

    //     }catch(error){
    //         console.log(error);

    //     }
    // };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("handle Submit....",e);
        
        if (!validate()) return;

        dispatch(addUserAsync(form));
        navigate("/Users");

    };
    console.log("handleSubmit......", handleSubmit);
    


    return (

        <form onSubmit={handleSubmit}>
            <input placeholder="Name"
                onChange={(e) => setForm({ ...form, name: e.target.value })} />

            <p>{errors.name}</p>

            <input placeholder="Email"
                onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <p>{errors.email}</p>

            <input placeholder="Age"
                onChange={(e) => setForm({ ...form, age: e.target.value })} />

            <p>{errors.age}</p>

            <input placeholder="Company"
                onChange={(e) => setForm({ ...form, company: e.target.value })} />

            <p>{errors.company}</p>

            <input placeholder="Phone"
                onChange={(e) => setForm({ ...form, phone: e.target.value })} />

            <p>{errors.phone}</p>

            <input placeholder="Latitude"
                onChange={(e) => setForm({ ...form, latitude: e.target.value })} />

            <p>{errors.latitude}</p>

            <input placeholder="Longitude"
                onChange={(e) => setForm({ ...form, longitude: e.target.value })} />

            <p>{errors.longitude}</p>

            <input placeholder="FavoriteFruit"
                onChange={(e) => setForm({ ...form, favoriteFruit: e.target.value })} />

            <p>{errors.favoriteFruit}</p>

            <input placeholder="Gender"
                onChange={(e) => setForm({ ...form, gender: e.target.value })} />

            <p>{errors.gender}</p>

            <input placeholder="isActive"
                onChange={(e) => setForm({ ...form, isActive: e.target.value })} />

            <p>{errors.isActive}</p>

            <button type="submit">Add User</button>
        </form>
    );
};
export default AddUser;