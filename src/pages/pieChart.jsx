import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const EyeColorChart = () => {
    const [chartData, setChartData] = useState(null);

    useEffect(() => {
        fetch('http://localhost:3001/users')
            .then(res => res.json())
            .then(users => {
                const counts = users.reduce((acc, user) => {
                    const color = user.eyeColor || 'Unknown';
                    acc[color] = (acc[color] || 0) + 1;
                    return acc;
                }, {});

                setChartData({
                    labels: Object.keys(counts),
                    datasets: [{
                        data: Object.values(counts),
                        backgroundColor: [
                            '#3b82f6',
                            '#a16207',
                            '#10b981',
                            '#8b5cf6',
                            '#f59e0b'
                        ],
                        borderWidth: 1
                    }]
                });
            });
    }, []);

    return (
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">
                Eye Color Distribution
            </h2>

            <div className="w-[300px] h-[300px]">
                {chartData && (
                    <Pie
                        data={chartData}
                        options={{
                            maintainAspectRatio: false,
                            plugins: {
                                legend: {
                                    position: 'bottom'
                                }
                            }
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export default EyeColorChart;