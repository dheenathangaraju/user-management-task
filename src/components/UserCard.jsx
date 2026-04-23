import { useNavigate } from "react-router-dom";
import Dialog from '@mui/material/Dialog';
import { useState } from "react";
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import { useDispatch } from "react-redux";
import { deleteUserAsync, fetchUsers } from "../redux/slices/userSlice";

const UserCard = ({ user }) => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        dispatch(deleteUserAsync(id));
        dispatch(fetchUsers());
        navigate("/Users");
    };

    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this user?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={() => { handleDelete(user.id); setOpen(false); }} color="error">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            <div className="w-full h-52 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                    src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000"
                    alt="user"
                    className="h-full w-full object-cover object-center"
                />
            </div>

            <div className="p-4 text-center space-y-2">
                <h2 className="text-lg font-semibold text-gray-800">
                    {user.name}
                </h2>

                <p className="text-sm text-gray-500">{user.email}</p>

                <div className="flex justify-center gap-4 text-sm text-gray-600">
                    <span>Age: {user.age}</span>
                    <span>•</span>
                    <span>{user.company}</span>
                </div>


                <div>
                    <span
                        className={`px-3 py-1 rounded-full text-xs font-medium
                        ${user.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"}`}
                    >
                        {user.isActive ? "Active" : "Inactive"}
                    </span>
                </div>

                <div className="flex justify-between gap-2 pt-3">
                    <button
                        onClick={() => navigate(`/UserDetails/${user.id}`)}
                        className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition"
                    >
                        View
                    </button>

                    <button
                        onClick={() => navigate(`/EditUser/${user.id}`)}
                        className="flex-1 bg-green-400 text-white py-2 rounded-lg text-sm hover:bg-yellow-500 transition"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => setOpen(true)}
                        className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm hover:bg-red-600 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserCard;