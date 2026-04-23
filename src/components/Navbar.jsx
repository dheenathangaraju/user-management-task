import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

function Navbar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('auth');
        navigate('/login');
    };

    return (
        <>
            
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Confirm Logout</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to logout?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={() => { handleLogout(); setOpen(false); }}>
                        Logout
                    </Button>
                </DialogActions>
            </Dialog>

            
            <nav className="bg-white shadow-md fixed top-0 w-full z-50">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">

                    <h1 className="text-xl font-bold text-blue-600">
                        User Dashboard
                    </h1>

                    <div className="flex gap-6 items-center">
                        <button
                            className="text-gray-700 hover:text-blue-600 font-medium"
                            onClick={() => navigate('/users')}
                        >
                            User List
                        </button>

                        <button
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                            onClick={() => setOpen(true)}
                        >
                            Logout
                        </button>
                    </div>

                </div>
            </nav>
        </>
    );
}

export default Navbar;