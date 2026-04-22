import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const EyeColorChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3001/users');
        const users = await response.json();

        const counts = users.reduce((acc, user) => {
          const color = user.eyeColor || 'Unknown';
          acc[color] = (acc[color] || 0) + 1;
          return acc;
        }, {});

        setChartData({
          labels: Object.keys(counts),
          datasets: [
            {
              label: 'Number of Users',
              data: Object.values(counts),
              backgroundColor: [
                'rgba(54, 162, 235, 0.6)',  
                'rgba(139, 69, 19, 0.6)',   
                'rgba(75, 192, 192, 0.6)',   
                'rgba(153, 102, 255, 0.6)',  
                'rgba(255, 159, 64, 0.6)',   
              ],
              borderColor: 'white',
              borderWidth: 2,
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching eye color data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="flex  items-center p-10">
      <div className="w-full max-w-md bg-[#d6c1ab] p-8 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-gray-800 text-center mb-6">
          User Eye Color
        </h2>
        <div className="h-64">
          {chartData && (
            <Pie 
              data={chartData} 
              options={{ 
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: 'bottom' }
                }
              }} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EyeColorChart;