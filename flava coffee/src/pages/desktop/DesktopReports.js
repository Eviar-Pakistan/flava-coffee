import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Download } from 'lucide-react';
import { useState } from 'react';
import { CityPerformanceChart, OrdersTrendChart, } from '../../components/charts/Charts';
import { DataTable, PageHeader, Panel, PrimaryButton, SelectField, StatCard, Tabs, } from '../../components/desktop/ui';
import { cityChartData, ordersTrend, reportByCity, reportSummary, } from '../../data/mockData';
import { downloadCsv, downloadPdf } from '../../lib/download';
import { useOps } from '../../store/OpsProvider';
const tabs = ['Overview', 'By City', 'Exports'];
export function DesktopReports() {
    const { data } = useOps();
    const [activeTab, setActiveTab] = useState('Overview');
    const [period, setPeriod] = useState('Last 30 days');
    const exportSummary = () => {
        downloadPdf(`flava-report-${period.replace(/\s+/g, '-').toLowerCase()}.pdf`, [
            'Flava Coffee Operations',
            `Report period: ${period}`,
            '',
            ...reportSummary.map((item) => `${item.title}: ${item.value} (${item.change})`),
            '',
            ...reportByCity.map((row) => `${row.city}: ${row.orders} orders, ${row.revenue}, fulfillment ${row.fulfillment}`),
            '',
            `Open orders in the system: ${data.orders.length}`,
            `Customers: ${data.customers.length}`,
        ]);
    };
    const downloads = {
        'Sales by city (CSV)': () => downloadCsv('sales-by-city.csv', [
            ['City', 'Orders', 'Revenue', 'Fulfillment', 'Returns'],
            ...reportByCity.map((row) => [
                row.city,
                String(row.orders),
                row.revenue,
                row.fulfillment,
                row.returns,
            ]),
        ]),
        'Warehouse utilization (PDF)': () => downloadPdf('warehouse-utilization.pdf', [
            'Warehouse utilization',
            `Period: ${period}`,
            '',
            ...data.warehouses.map((warehouse) => `${warehouse.code} ${warehouse.name}: ${warehouse.usedMt} / ${warehouse.capacityMt} MT`),
        ]),
        'Customer ledger snapshot (XLSX)': () => downloadCsv('customer-ledger.csv', [
            ['ID', 'Customer', 'City', 'Outstanding', 'Status'],
            ...data.customers.map((customer) => [
                customer.id,
                customer.name,
                customer.city,
                customer.outstanding,
                customer.status,
            ]),
        ]),
        'Dispatch SLA report (PDF)': () => downloadPdf('dispatch-sla.pdf', [
            'Dispatch SLA',
            `Period: ${period}`,
            '',
            ...data.dispatches.map((item) => `${item.id} ${item.customer} ${item.city} ${item.status}`),
        ]),
    };
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Reports", subtitle: "Operational and financial performance across cities.", action: _jsxs(PrimaryButton, { onClick: exportSummary, children: [_jsx(Download, { className: "h-4 w-4" }), "Export PDF"] }), meta: _jsx(SelectField, { label: "Period", value: period, onChange: setPeriod, options: ['Last 7 days', 'Last 30 days', 'This quarter', 'YTD'] }) }), _jsx("div", { className: "mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4", children: reportSummary.map((item) => (_jsx(StatCard, { label: item.title, value: item.value, trend: item.change, trendUp: item.up, hint: item.detail }, item.title))) }), _jsxs(Panel, { children: [_jsx("div", { className: "px-4 pt-2", children: _jsx(Tabs, { tabs: tabs, active: activeTab, onChange: setActiveTab }) }), activeTab === 'Overview' ? (_jsxs("div", { className: "grid gap-6 p-5 lg:grid-cols-2", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-sm font-semibold", children: "City Performance" }), _jsxs("p", { className: "mt-1 text-xs text-muted", children: ["Orders vs revenue (", period, ")"] }), _jsx("div", { className: "mt-4", children: _jsx(CityPerformanceChart, { data: cityChartData }) })] }), _jsxs("div", { children: [_jsx("h2", { className: "text-sm font-semibold", children: "Orders Trend" }), _jsx("p", { className: "mt-1 text-xs text-muted", children: "Volume trajectory" }), _jsx("div", { className: "mt-4", children: _jsx(OrdersTrendChart, { data: ordersTrend }) })] })] })) : activeTab === 'By City' ? (_jsx(DataTable, { rows: reportByCity, rowKey: (row) => row.city, columns: [
                            {
                                key: 'city',
                                header: 'City',
                                render: (row) => _jsx("span", { className: "font-semibold", children: row.city }),
                            },
                            { key: 'orders', header: 'Orders', render: (row) => row.orders },
                            { key: 'revenue', header: 'Revenue', render: (row) => row.revenue },
                            {
                                key: 'fulfillment',
                                header: 'Fulfillment',
                                render: (row) => row.fulfillment,
                            },
                            { key: 'returns', header: 'Returns', render: (row) => row.returns },
                        ] })) : (_jsx("div", { className: "space-y-3 p-6", children: [
                            'Sales by city (CSV)',
                            'Warehouse utilization (PDF)',
                            'Customer ledger snapshot (XLSX)',
                            'Dispatch SLA report (PDF)',
                        ].map((label) => (_jsxs("div", { className: "flex items-center justify-between rounded-xl border border-border px-4 py-3", children: [_jsx("p", { className: "text-sm font-medium", children: label }), _jsxs("button", { type: "button", onClick: () => downloads[label]?.(), className: "inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700", children: [_jsx(Download, { className: "h-3.5 w-3.5" }), "Download"] })] }, label))) }))] })] }));
}
