import React, { useEffect, useState } from 'react';
import UserData from '../../db.json';
import Navbar from '../components/Navbar';
import EyeColorChart from './pieChart';
import UserAgeChart from './barChart';
import { Outlet } from "react-router-dom";

function Dashboard() {
    const [totalUser, setTotalUser] = useState(0);
    const [activeUsers, setActiveUsers] = useState(0);
    const [averageAge, setAverageAge] = useState(0);
    const [viewType, setViewType] = useState("active");
    const inactiveUsers = totalUser - activeUsers;

    useEffect(() => {
        const users = UserData.users;

        const totalUsers = users.length;
        const activeUsersCount = users.filter(user => user.isActive).length;

        const totalAge = users.reduce((acc, user) => {
            return acc + Number(user.age || 0);
        }, 0);

        const avgAge = totalUsers > 0
            ? Math.floor(totalAge / totalUsers)
            : 0;

        setTotalUser(totalUsers);
        setActiveUsers(activeUsersCount);
        setAverageAge(avgAge);
    }, []);

    return (
        <div className="bg-gray-100 min-h-screen">
            <Navbar />

            <div className="pt-24 px-6 max-w-7xl mx-auto">


                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

                    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-blue-500 hover:shadow-xl transition">
                        <p className="text-gray-500 text-sm">Total Users</p>
                        <h2 className="text-3xl font-bold text-gray-800">{totalUser}</h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-green-500 hover:shadow-xl transition">
                        <p className="text-gray-500 text-sm">Active Users</p>
                        <h2 className="text-3xl font-bold text-gray-800">{activeUsers}</h2>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-orange-500 hover:shadow-xl transition">
                        <p className="text-gray-500 text-sm">Average Age</p>
                        <h2 className="text-3xl font-bold text-gray-800">{averageAge}</h2>
                    </div>

                </div>

                <div className="bg-white rounded-2xl shadow-md p-6 mb-10">

                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-lg font-semibold text-gray-700">
                            User Status
                        </h2>

                        <div className="flex bg-gray-200 rounded-lg p-1">
                            <button
                                onClick={() => setViewType("active")}
                                className={`px-4 py-1 rounded-md text-sm font-medium transition 
                ${viewType === "active" ? "bg-blue-500 text-white" : "text-gray-600"}`}
                            >
                                Active
                            </button>

                            <button
                                onClick={() => setViewType("inactive")}
                                className={`px-4 py-1 rounded-md text-sm font-medium transition 
                ${viewType === "inactive" ? "bg-red-500 text-white" : "text-gray-600"}`}
                            >
                                Inactive
                            </button>
                        </div>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div
                            className={`h-full transition-all duration-500 
            ${viewType === "active" ? "bg-blue-500" : "bg-red-500"}`}
                            style={{
                                width: `${viewType === "active"
                                    ? (activeUsers / totalUser) * 100
                                    : (inactiveUsers / totalUser) * 100
                                    }%`
                            }}
                        />
                    </div>

                    {/* 🔹 Label */}
                    <div className="mt-2 text-sm text-gray-600">
                        {viewType === "active"
                            ? `Active Users: ${activeUsers}`
                            : `Inactive Users: ${inactiveUsers}`}
                    </div>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <EyeColorChart />
                    <UserAgeChart />
                </div>
                <div className="mt-6 px-6">
                    <Outlet />
                </div>

            </div>
        </div>
    );
}

export default Dashboard;