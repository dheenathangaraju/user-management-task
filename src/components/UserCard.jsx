import { useNavigate } from "react-router-dom";
// import { deleteUser } from "../services/api";
import Dialog from '@mui/material/Dialog';
import { useState } from "react";
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import { useDispatch } from "react-redux";
import { deleteUserAsync , fetchUsers} from "../redux/slices/userSlice";


const UserCard = ({ user }) => {
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const navigate = useNavigate();

    const cardStyle = {
        border: '1px solid #161111',
        borderRadius: '8px',
        padding: '16px',
        width: '250px',
        textAlign: 'center',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    };

    const imageStyle = {
        width: '100px',
        height: '100px',
        borderRadius: '50%',
        objectFit: 'cover'
    };

    const buttonGroupStyle = {
        display: 'flex',
        justifyContent: 'space-around',
        marginTop: '10px'
    };
     const dispatch = useDispatch();

    const handleDelete = (id) => {
        // await deleteUser(id);
        // fetchUsers();
       
        dispatch(deleteUserAsync(id));
        dispatch(fetchUsers());

        navigate("/Users");
    };

    function handleView() {
        navigate(`/UserDetails/${user.id}`);
    }

    function handleEdit() {
        navigate(`/EditUser/${user.id}`);
    }



    return (
        <div style={cardStyle}>
            <div>
                <Dialog
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="alert-dialog-title"
                    aria-describedby="alert-dialog-description"
                    role="alertdialog"
                >
                    <DialogTitle id="alert-dialog-title">
                        {"Confirm Delete"}
                    </DialogTitle>
                    <DialogContent>
                        <DialogContentText id="alert-dialog-description">
                           Are you sure you want to delete the user ?
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose} autoFocus>
                            Cancel
                        </Button>
                        <Button onClick={() =>{ handleDelete(user.id); handleClose()}}>Delete</Button>
                    </DialogActions>

                </Dialog>


                <img src={'https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000'} width="230" />
                <h3>Name: {user.name}</h3>
                <p>Email: {user.email}</p>
                <p>Age: {user.age}</p>
                <p>Company: {user.company}</p>
                {/* <p>Active: {user.isActive.toString()}</p>
                    <p>FavoriteFruit: {user.favoriteFruit}</p> */}

                <button onClick={handleView}>View</button>
                <button onClick={handleEdit}>Edit</button>
                <button onClick={handleClickOpen}>Delete</button>
                {/* <button onClick={() => handleDelete(user.id) }>Delete</button> */}

            </div>
        </div>
    );
};

export default UserCard;