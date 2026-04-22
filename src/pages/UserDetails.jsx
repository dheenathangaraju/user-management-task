import { useLocation, useParams, Navigate, useNavigate } from "react-router-dom";
import Dialog from '@mui/material/Dialog';

import MapView from "./MapView";
import { useState,useEffect } from "react";
import { getUserById } from "../services/api";

export default function UserDetails() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState({});
   const [open, setOpen] = useState(false);

  useEffect(() => {
    getUserById(id).then(res => {
      setUser(res)

    });
  }, [id]);

  if (!user) {

    return (
      <div>
        <h2>No user data found for ID: {id}</h2>
        <button onClick={() => navigate("/users")}>Go Back</button>
      </div>
    );
  }
 
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  
  return (
    <div style={{ padding: "1rem" }}>
      <h2>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Company:</strong> {user.company}</p>
      <p><strong>Address:</strong> {user.address}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>About:</strong> {user.about}</p>


      <h3>User Tags</h3>

      {user.tags?.map((tag)=>(
        <li key={tag.id}>{tag}</li>
      ))}

      <h3>User Friends</h3>

      {user.friends?.map((users)=>(
        <li key={users.id}>{users.name}</li>
      ))}

      <button onClick={() => navigate("/users")}>Back</button>
      <button onClick={handleClickOpen}>Open Map</button>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      ><MapView latitude={user.latitude} longitude={user.longitude} /></Dialog>
      
    </div>
  );
}
