import { Navigate, useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import { Outlet } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };
    const handleLogout = () => {
        localStorage.removeItem('auth');
        navigate('/login');
    }

    const handleUserList = () => {
        navigate('/users');
    }
    return (
        <div>

            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                role="alertdialog"
            >
                <DialogTitle id="alert-dialog-title">
                    {"Confirm Logout"}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        Are you sure want to Logout ?
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose} autoFocus>
                        Cancel
                    </Button>
                    <Button onClick={() => { handleLogout(); handleClose() }}>Ok</Button>
                </DialogActions>
            </Dialog>

            <nav className="bg-[#66615b] text-white shadow-md fixed top-0 w-full z-[10]">
                <div >
                    <div className="flex justify-between h-20 px-10">

                        <div className="flex-shrink-0 flex justify-start  items-center ">
                            <span className="text-2xl font-bold text-black-600 ">UserName</span>
                        </div>

                        <div className="md:flex space-x-8 ">
                            <button className="font-bold text-2xl" onClick={handleUserList}>User List</button>
                            <button className="font-bold text-2xl" onClick={handleClickOpen}>Logout</button>
                        </div>

                    </div>
                </div>
            </nav>
        </div>


    )
}
export default Navbar;