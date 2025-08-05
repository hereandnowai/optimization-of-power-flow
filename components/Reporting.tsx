import React from 'react';
import Card from './Card';

const reports = [
    { name: 'Daily Power Loss Report', date: '2023-10-27', type: 'PDF' },
    { name: 'Weekly Voltage Profile', date: '2023-10-26', type: 'Excel' },
    { name: 'Monthly Optimization Log', date: '2023-10-25', type: 'PDF' },
    { name: 'Generator G1 Performance', date: '2023-10-24', type: 'Excel' },
    { name: 'Q3 2023 System Summary', date: '2023-10-01', type: 'PDF' },
];

export default function Reporting() {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Reporting & Analytics</h2>

            <Card title="Generate New Report">
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-1">Report Type</label>
                        <select className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                            <option>Power Loss Summary</option>
                            <option>Voltage Stability Analysis</option>
                            <option>Asset Loading Report</option>
                            <option>Optimization History</option>
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Time Range</label>
                        <select className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                            <option>Last 24 Hours</option>
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <button className="w-full bg-primary text-secondary font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors">
                        Generate
                    </button>
                </div>
            </Card>

            <Card title="Generated Reports">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="border-b-2 border-secondary">
                            <tr>
                                <th className="p-3 text-sm font-semibold text-primary">Report Name</th>
                                <th className="p-3 text-sm font-semibold text-primary">Date</th>
                                <th className="p-3 text-sm font-semibold text-primary text-center">Format</th>
                                <th className="p-3 text-sm font-semibold text-primary text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map((report, index) => (
                                <tr key={index} className="border-b border-secondary hover:bg-secondary">
                                    <td className="p-3 font-medium text-white">{report.name}</td>
                                    <td className="p-3 text-gray-400">{report.date}</td>
                                    <td className="p-3 text-center">
                                        <span className={`px-2 py-1 text-xs font-bold rounded-full ${report.type === 'PDF' ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                                            {report.type}
                                        </span>
                                    </td>
                                    <td className="p-3 text-center">
                                        <button className="text-primary hover:underline">Download</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
