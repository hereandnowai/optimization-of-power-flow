
import React from 'react';
import Card from './Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

const optimizationData = [
    { name: 'Power Loss', Before: 4.5, After: 2.1 },
    { name: 'Voltage Deviation', Before: 0.08, After: 0.03 },
    { name: 'Operational Cost', Before: 12500, After: 11800 },
];

const Optimization: React.FC = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Power Flow Optimization</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Card title="Optimization Parameters">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Objective</label>
                                <select className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                                    <option>Minimize Power Loss</option>
                                    <option>Minimize Generation Cost</option>
                                    <option>Improve Voltage Profile</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Algorithm</label>
                                <select className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                                    <option>Newton-Raphson</option>
                                    <option>Fast Decoupled</option>
                                    <option>Genetic Algorithm</option>
                                </select>
                            </div>
                             <div className="space-y-2">
                                <label className="flex items-center">
                                    <input type="checkbox" className="form-checkbox h-5 w-5 bg-secondary text-primary border-gray-600 rounded focus:ring-primary" defaultChecked/>
                                    <span className="ml-2 text-gray-300">Respect Line Limits</span>
                                </label>
                                 <label className="flex items-center">
                                    <input type="checkbox" className="form-checkbox h-5 w-5 bg-secondary text-primary border-gray-600 rounded focus:ring-primary" defaultChecked/>
                                    <span className="ml-2 text-gray-300">Respect Generation Limits</span>
                                </label>
                            </div>
                            <button className="w-full bg-primary text-secondary font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors">
                                Run Optimization
                            </button>
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-2">
                    <Card title="Optimization Results: Before vs. After">
                         <div style={{ width: '100%', height: 350 }}>
                            <ResponsiveContainer>
                                <BarChart data={optimizationData} layout="vertical" margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                                    <XAxis type="number" stroke="#a0aec0" />
                                    <YAxis type="category" dataKey="name" stroke="#a0aec0" width={120} />
                                    <Tooltip contentStyle={{ backgroundColor: '#002a2a', border: '1px solid #FFDF00', color: '#fff' }}/>
                                    <Legend />
                                    <Bar dataKey="Before" fill="#f87171" />
                                    <Bar dataKey="After" fill="#34d399" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>

            <Card title="Optimization Log">
                <div className="bg-black p-4 rounded-md h-64 overflow-y-auto font-mono text-sm">
                    <p><span className="text-green-400">[INFO]</span> Starting optimization process...</p>
                    <p><span className="text-green-400">[INFO]</span> Objective: Minimize Power Loss. Algorithm: Newton-Raphson.</p>
                    <p><span className="text-green-400">[INFO]</span> Iteration 1: Loss = 3.8%. Converging...</p>
                    <p><span className="text-green-400">[INFO]</span> Iteration 2: Loss = 2.9%. Converging...</p>
                    <p><span className="text-green-400">[INFO]</span> Iteration 3: Loss = 2.3%. Converging...</p>
                    <p><span className="text-yellow-400">[WARN]</span> Bus L2 voltage at 0.94 p.u. - adjusting reactive power.</p>
                    <p><span className="text-green-400">[INFO]</span> Iteration 4: Loss = 2.1%. Converged.</p>
                    <p><span className="text-blue-400">[SUCCESS]</span> Optimization complete. Total loss reduced by 53.3%.</p>
                </div>
            </Card>
        </div>
    );
};

export default Optimization;
