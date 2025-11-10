
import React, { useEffect, useRef } from 'react';

declare global {
    interface Window {
        Chart: any;
    }
}

const MarketShareChart: React.FC = () => {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstance = useRef<any>(null);

    useEffect(() => {
        if (chartRef.current && window.Chart) {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }

            const ctx = chartRef.current.getContext('2d');
            if (ctx) {
                chartInstance.current = new window.Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'Oracle', 'MongoDB', 'SQLite', 'Firebase', 'Other'],
                        datasets: [{
                            label: 'Market Share (New Deployments)',
                            data: [30, 25, 15, 10, 8, 5, 3, 4],
                            backgroundColor: [
                                '#0e7490', 
                                '#059669', 
                                '#0284c7', 
                                '#c2410c', 
                                '#16a34a', 
                                '#65a30d',
                                '#f59e0b',
                                '#9ca3af'
                            ],
                            borderColor: '#ffffff',
                            borderWidth: 2
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    font: {
                                        family: "'Inter', sans-serif"
                                    }
                                }
                            },
                            tooltip: {
                                callbacks: {
                                    label: function(context: any) {
                                        let label = context.label || '';
                                        if (label) {
                                            label += ': ';
                                        }
                                        if (context.parsed !== null) {
                                            label += context.parsed + '%';
                                        }
                                        return label;
                                    }
                                }
                            }
                        }
                    }
                });
            }
        }
        
        return () => {
            if(chartInstance.current) {
                chartInstance.current.destroy();
            }
        }
    }, []);

    return (
        <div className="relative w-full max-w-lg mx-auto h-80 md:h-96">
            <canvas ref={chartRef}></canvas>
        </div>
    );
};

export default MarketShareChart;
