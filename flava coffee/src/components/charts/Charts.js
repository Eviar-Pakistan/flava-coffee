import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Filler, Legend, LinearScale, LineElement, PointElement, Tooltip, } from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);
const hiddenScales = {
    x: { display: false, grid: { display: false } },
    y: { display: false, grid: { display: false } },
};
export function SparkBar({ data, color = '#2563eb' }) {
    return (_jsx("div", { className: "h-10 w-16", children: _jsx(Bar, { data: {
                labels: data.map((_, i) => String(i)),
                datasets: [
                    {
                        data,
                        backgroundColor: color,
                        borderRadius: 2,
                        barPercentage: 0.7,
                        categoryPercentage: 0.8,
                    },
                ],
            }, options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: hiddenScales,
            } }) }));
}
export function SparkLine({ data, color = '#10b981', fill = true }) {
    return (_jsx("div", { className: "h-8 w-20", children: _jsx(Line, { data: {
                labels: data.map((_, i) => String(i)),
                datasets: [
                    {
                        data,
                        borderColor: color,
                        borderWidth: 2,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 0,
                        fill,
                        backgroundColor: (ctx) => {
                            const chart = ctx.chart;
                            const { ctx: c, chartArea } = chart;
                            if (!chartArea)
                                return 'rgba(16,185,129,0.12)';
                            const gradient = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                            gradient.addColorStop(0, 'rgba(16,185,129,0.25)');
                            gradient.addColorStop(1, 'rgba(16,185,129,0)');
                            return gradient;
                        },
                    },
                ],
            }, options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: hiddenScales,
            } }) }));
}
export function DeliveryRing({ value }) {
    const remaining = 100 - value;
    return (_jsxs("div", { className: "relative h-12 w-12", children: [_jsx(Doughnut, { data: {
                    labels: ['Done', 'Rest'],
                    datasets: [
                        {
                            data: [value, remaining],
                            backgroundColor: ['#2563eb', '#e5e7eb'],
                            borderWidth: 0,
                        },
                    ],
                }, options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '72%',
                    plugins: { legend: { display: false }, tooltip: { enabled: false } },
                } }), _jsxs("span", { className: "pointer-events-none absolute inset-0 flex items-center justify-center text-[10px] font-bold text-brand-700", children: [value, "%"] })] }));
}
export function CityPerformanceChart({ data }) {
    return (_jsx("div", { className: "h-64 w-full", children: _jsx(Bar, { data: {
                labels: data.map((d) => d.city),
                datasets: [
                    {
                        label: 'Orders',
                        data: data.map((d) => d.orders),
                        backgroundColor: '#93c5fd',
                        borderRadius: 4,
                        barPercentage: 0.7,
                    },
                    {
                        label: 'Revenue (M)',
                        data: data.map((d) => d.revenue),
                        backgroundColor: '#2563eb',
                        borderRadius: 4,
                        barPercentage: 0.7,
                    },
                ],
            }, options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { boxWidth: 12, font: { size: 11 } },
                    },
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#6b7280', font: { size: 12 } },
                    },
                    y: {
                        grid: { color: '#e5e7eb' },
                        border: { display: false },
                        ticks: { color: '#6b7280', font: { size: 12 } },
                    },
                },
            } }) }));
}
export function OrdersTrendChart({ data }) {
    return (_jsx("div", { className: "h-64 w-full", children: _jsx(Line, { data: {
                labels: data.map((d) => d.month),
                datasets: [
                    {
                        label: 'Orders',
                        data: data.map((d) => d.orders),
                        borderColor: '#2563eb',
                        backgroundColor: 'rgba(37, 99, 235, 0.12)',
                        borderWidth: 2.5,
                        tension: 0.35,
                        fill: true,
                        pointRadius: 4,
                        pointBackgroundColor: '#2563eb',
                    },
                ],
            }, options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#6b7280', font: { size: 12 } },
                    },
                    y: {
                        min: 280,
                        max: 450,
                        grid: { color: '#e5e7eb' },
                        border: { display: false },
                        ticks: { color: '#6b7280', font: { size: 12 } },
                    },
                },
            } }) }));
}
