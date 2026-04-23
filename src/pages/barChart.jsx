import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import axios from 'axios';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const UserAgeChart = () => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:3001/users')
            .then(res => {
                const users = res.data;

                setChartData({
                    labels: users.map(user => user.name),
                    datasets: [{
                        label: 'Age',
                        data: users.map(user => user.age),
                        backgroundColor: '#3b82f6'
                    }]
                });
            });
    }, []);

    return (
        <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
                User Age Distribution
            </h2>

            <div className="h-80">
                {chartData && (
                    <Bar
                        data={chartData}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: { beginAtZero: true }
                            }
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export default UserAgeChart;