
import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { GridNode, GridLink } from '../types';
import { getGridInsights } from '../services/geminiService';
import Card from './Card';
import GeminiAssistant from './GeminiAssistant';
import { NavIcons } from '../constants';

const mockNodes: GridNode[] = [
    { id: 'G1', type: 'generator', x: 50, y: 150, voltage: 1.05 },
    { id: 'S1', type: 'substation', x: 150, y: 50, voltage: 1.02 },
    { id: 'S2', type: 'substation', x: 250, y: 150, voltage: 0.98 },
    { id: 'S3', type: 'substation', x: 150, y: 250, voltage: 1.01 },
    { id: 'L1', type: 'load', x: 350, y: 50, voltage: 0.96 },
    { id: 'L2', type: 'load', x: 350, y: 250, voltage: 0.94 },
];

const mockLinks: GridLink[] = [
    { source: 'G1', target: 'S1', load: 60 },
    { source: 'G1', target: 'S3', load: 75 },
    { source: 'S1', target: 'S2', load: 40 },
    { source: 'S2', target: 'L1', load: 85 },
    { source: 'S3', target: 'S2', load: 55 },
    { source: 'S3', 'target': 'L2', load: 92 },
];

const mockLoadData = [
    { name: '00:00', load: 280 }, { name: '04:00', load: 250 },
    { name: '08:00', load: 450 }, { name: '12:00', load: 580 },
    { name: '16:00', load: 550 }, { name: '20:00', load: 620 },
];

const NodeComponent: React.FC<{ node: GridNode }> = ({ node }) => {
    const isVoltageOk = node.voltage >= 0.95 && node.voltage <= 1.05;
    const color = isVoltageOk ? 'fill-primary' : 'fill-red-500';
    const strokeColor = isVoltageOk ? 'stroke-primary' : 'stroke-red-500';

    let shape;
    switch (node.type) {
        case 'generator':
            shape = <circle cx={node.x} cy={node.y} r="12" className={color} stroke="#fff" strokeWidth="2" />;
            break;
        case 'substation':
            shape = <rect x={node.x - 10} y={node.y - 10} width="20" height="20" className={color} stroke="#fff" strokeWidth="2" />;
            break;
        case 'load':
            shape = <polygon points={`${node.x},${node.y - 12} ${node.x + 10},${node.y + 10} ${node.x - 10},${node.y + 10}`} className={color} stroke="#fff" strokeWidth="2" />;
            break;
    }

    return (
        <g className="cursor-pointer group">
            {shape}
            <text x={node.x} y={node.y - 20} textAnchor="middle" className="fill-white font-semibold text-xs hidden group-hover:block">{node.id}</text>
            <text x={node.x} y={node.y + 25} textAnchor="middle" className={`${strokeColor.replace('stroke', 'fill')} font-bold text-sm hidden group-hover:block`}>{node.voltage.toFixed(3)} pu</text>
        </g>
    );
};

const LinkComponent: React.FC<{ link: GridLink; nodes: GridNode[] }> = ({ link, nodes }) => {
    const sourceNode = nodes.find(n => n.id === link.source);
    const targetNode = nodes.find(n => n.id === link.target);
    if (!sourceNode || !targetNode) return null;

    const isOverloaded = link.load > 80;
    const strokeColor = isOverloaded ? 'stroke-red-500' : 'stroke-primary';

    return (
        <g>
            <line x1={sourceNode.x} y1={sourceNode.y} x2={targetNode.x} y2={targetNode.y} className={`${strokeColor} opacity-30`} strokeWidth="3" />
            <line x1={sourceNode.x} y1={sourceNode.y} x2={targetNode.x} y2={targetNode.y} className={`${strokeColor} animate-flow`} strokeWidth="3" strokeDasharray="5 5" />
        </g>
    );
};

const Dashboard: React.FC = () => {
    const [initialInsight, setInitialInsight] = useState("Analyzing grid data...");

    useEffect(() => {
        const fetchInsights = async () => {
            const insight = await getGridInsights(mockNodes, mockLinks);
            setInitialInsight(insight);
        };
        fetchInsights();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">System Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card title="Total Load" icon={<NavIcons.Bolt />}>
                    <p className="text-3xl font-bold text-white">620 MW</p>
                    <p className="text-sm text-green-400">+5% from last hour</p>
                </Card>
                <Card title="Power Loss" icon={<NavIcons.Optimization />}>
                    <p className="text-3xl font-bold text-white">2.1%</p>
                    <p className="text-sm text-gray-400">Target: &lt;2.5%</p>
                </Card>
                <Card title="Voltage Stability" icon={<NavIcons.Forecasting />}>
                    <p className="text-3xl font-bold text-white">Stable</p>
                    <p className="text-sm text-gray-400">2 nodes near limit</p>
                </Card>
                <Card title="System Alerts" icon={<NavIcons.Alert />}>
                    <p className="text-3xl font-bold text-red-500">2 Active</p>
                    <p className="text-sm text-gray-400">1 Overload, 1 Undervoltage</p>
                </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card title="Live Grid Topology" className="h-full">
                        <svg viewBox="0 0 400 300" className="w-full h-auto">
                            {mockLinks.map((link, i) => <LinkComponent key={i} link={link} nodes={mockNodes} />)}
                            {mockNodes.map(node => <NodeComponent key={node.id} node={node} />)}
                        </svg>
                    </Card>
                </div>
                <div className="lg:col-span-1">
                    <GeminiAssistant initialMessage={initialInsight} />
                </div>
            </div>
             <Card title="Today's Load Curve">
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <LineChart data={mockLoadData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                            <XAxis dataKey="name" stroke="#a0aec0" />
                            <YAxis stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#002a2a', border: '1px solid #FFDF00', color: '#fff' }} />
                            <Legend />
                            <Line type="monotone" dataKey="load" stroke="#FFDF00" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;
