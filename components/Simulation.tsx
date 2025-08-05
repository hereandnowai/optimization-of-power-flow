
import React from 'react';
import Card from './Card';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

const simulationResult = [
    { name: 'Line S1-S2', "Pre-Fault": 40, "Post-Fault": 0 },
    { name: 'Line G1-S3', "Pre-Fault": 75, "Post-Fault": 95 },
    { name: 'Line S3-S2', "Pre-Fault": 55, "Post-Fault": 90 },
];

const Simulation: React.FC = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Scenario Simulation</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1">
                    <Card title="Simulation Setup">
                         <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Scenario Type</label>
                                <select className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                                    <option>Line Fault</option>
                                    <option>Generator Outage</option>
                                    <option>Sudden Load Increase</option>
                                    <option>Renewable Energy Drop</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Select Component</label>
                                <select className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                                    <option>Line S1-S2</option>
                                    <option>Generator G1</option>
                                    <option>Load L1</option>
                                </select>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Simulation Duration</label>
                                 <input type="range" min="1" max="60" defaultValue="5" className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary" />
                                 <p className="text-center text-gray-400">5 minutes</p>
                            </div>
                            <button className="w-full bg-primary text-secondary font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors">
                                Run Simulation
                            </button>
                        </div>
                    </Card>
                </div>
                 <div className="lg:col-span-2">
                    <Card title="Simulation Results: Line Load Changes">
                         <div style={{ width: '100%', height: 350 }}>
                            <ResponsiveContainer>
                                <BarChart data={simulationResult} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                                    <XAxis dataKey="name" stroke="#a0aec0" />
                                    <YAxis label={{ value: 'Load (%)', angle: -90, position: 'insideLeft', fill: '#a0aec0' }} stroke="#a0aec0" />
                                    <Tooltip contentStyle={{ backgroundColor: '#002a2a', border: '1px solid #FFDF00', color: '#fff' }}/>
                                    <Legend />
                                    <Bar dataKey="Pre-Fault" fill="#3b82f6" />
                                    <Bar dataKey="Post-Fault" fill="#ef4444" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </div>
            </div>
             <Card title="System Response Log">
                <div className="bg-black p-4 rounded-md h-64 overflow-y-auto font-mono text-sm">
                    <p><span className="text-blue-400">[SIM]</span> Starting simulation: Line Fault on S1-S2.</p>
                    <p><span className="text-red-500">[FAULT]</span> T=0s: Fault detected on Line S1-S2. Circuit breakers tripped.</p>
                    <p><span className="text-yellow-400">[ACTION]</span> T+0.1s: Rerouting power from S1 to S2 via G1-S3-S2 path.</p>
                    <p><span className="text-yellow-400">[WARN]</span> T+0.2s: Load on Line G1-S3 increased to 95%.</p>
                    <p><span className="text-yellow-400">[WARN]</span> T+0.2s: Load on Line S3-S2 increased to 90%.</p>
                    <p><span className="text-yellow-400">[ACTION]</span> T+1.5s: Increasing generation at G1 to stabilize voltage.</p>
                    <p><span className="text-green-400">[STABLE]</span> T+5.0s: System stabilized. Voltage at L1 is 0.97 p.u.</p>
                    <p><span className="text-blue-400">[SIM]</span> Simulation complete.</p>
                </div>
            </Card>
        </div>
    );
};

export default Simulation;
