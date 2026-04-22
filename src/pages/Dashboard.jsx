import { Navigate, useNavigate } from 'react-router-dom';
import UserData from '../../db.json'
import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import './dashboard.css';
import Navbar from '../components/Navbar';
import EyeColorChart from './pieChart';
import UserAgeChart from './barChart';

function Dashboard() {

    const [totalUser, setTotalUser] = useState(0)
    const [activeUsers, setActiveUsers] = useState(0)
    const [averageAge, setAverageAge] = useState(0)
    const navigate = useNavigate();

    useEffect(() => {
        const count = UserData.users.reduce((acc, curr) => {

            console.log("UserData.........", UserData);

            acc = curr._id ? acc + 1 : acc
            return acc
        }, 0)

        const totalActiveUser = UserData.users.reduce((acc, curr) => {
            acc = curr.isActive ? acc + 1 : acc
            return acc
        }, 0)

        const totalAverageAge = UserData.users.reduce((acc, curr) => {
            acc = curr.age ? acc + curr.age : acc
            return acc
        }, 0)

        console.log("totalAverageAge....", totalAverageAge);


        const averageAge = Math.floor(totalAverageAge / count)

        console.log("averageAge............", averageAge);

        setTotalUser(count)
        setActiveUsers(totalActiveUser)
        setAverageAge(averageAge)

    }, [])
    return (
        <div>
            <Navbar />
            <div className=' pt-20 bg-[#ded6b6] h-screen w-screen'>
                <div className='h-[300px] w-screen flex items-center justify-center'>
                    <div className="h-[200px] w-screen flex justify-evenly ">
                        <div className="bg-[#b8d8d8] shadow-lg rounded-lg p-6 w-80 h-50 text-center ">
                            <p className="mb-2 text-black font-bold text-2xl">Total User: {totalUser}</p>
                        </div>
                        <div className="bg-[#d5e5a3] shadow-lg rounded-lg p-6 w-80 h-50 text-center">
                            <p className="mb-2 text-black font-bold text-2xl">Active Users: {activeUsers}</p>
                        </div>
                        <div className="bg-[#f28d5c] shadow-lg rounded-lg p-6 w-80 h-50 text-center">
                            <p className="text-black font-bold text-2xl">Average Age: {averageAge}</p>
                        </div>
                    </div>
                </div>
                <div className='flex'>
                    <EyeColorChart />
                    <UserAgeChart />
                </div>

            </div>




            {/* <Outlet /> */}
        </div>
    )
}

export default Dashboard