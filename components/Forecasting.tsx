
import React from 'react';
import Card from './Card';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Area, ComposedChart } from 'recharts';
import { ForecastDataPoint } from '../types';

const forecastData: ForecastDataPoint[] = [
    { time: '12 AM', actual: 300, predicted: 290 },
    { time: '3 AM', actual: 250, predicted: 260 },
    { time: '6 AM', actual: 400, predicted: 410 },
    { time: '9 AM', actual: 550, predicted: 540 },
    { time: '12 PM', actual: 620, predicted: 630 },
    { time: '3 PM', actual: 610, predicted: 600 },
    { time: '6 PM', actual: 700, predicted: 710 },
    { time: '9 PM', actual: 550, predicted: 560 },
];

const futureForecast = [
    { time: '12 AM', predicted: 310 },
    { time: '3 AM', predicted: 270 },
    { time: '6 AM', predicted: 430 },
];

const Forecasting: React.FC = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Load Forecasting</h2>
            <Card title="24-Hour Load Forecast vs. Actual">
                <div style={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                        <ComposedChart data={[...forecastData, ...futureForecast]} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                             <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                            <XAxis dataKey="time" stroke="#a0aec0" />
                            <YAxis label={{ value: 'MW', angle: -90, position: 'insideLeft', fill: '#a0aec0' }} stroke="#a0aec0" />
                            <Tooltip contentStyle={{ backgroundColor: '#002a2a', border: '1px solid #FFDF00', color: '#fff' }} />
                            <Legend />
                            <Area type="monotone" dataKey="actual" fill="#ffffff30" stroke="#fff" name="Actual Load" />
                            <Line type="monotone" dataKey="predicted" stroke="#FFDF00" strokeWidth={3} name="Forecasted Load" dot={{ r: 4 }} activeDot={{ r: 7 }} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="Forecast Controls">
                    <div className="space-y-4">
                         <div>
                            <label htmlFor="model" className="block text-sm font-medium text-gray-300 mb-1">Forecasting Model</label>
                            <select id="model" className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                                <option>LSTM (Deep Learning)</option>
                                <option>XGBoost (Gradient Boosting)</option>
                                <option>Prophet (Time Series)</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="horizon" className="block text-sm font-medium text-gray-300 mb-1">Forecast Horizon</label>
                            <select id="horizon" className="w-full bg-secondary p-2 rounded-md border border-gray-600 focus:ring-primary focus:border-primary">
                                <option>Next 6 Hours</option>
                                <option>Next 12 Hours</option>
                                <option>Next 24 Hours</option>
                            </select>
                        </div>
                        <button className="w-full bg-primary text-secondary font-bold py-3 px-4 rounded-lg hover:bg-yellow-300 transition-colors">
                            Run New Forecast
                        </button>
                    </div>
                </Card>
                 <Card title="Forecast Accuracy">
                    <div className="space-y-4 text-center">
                        <div>
                            <p className="text-4xl font-bold text-white">98.7%</p>
                            <p className="text-gray-400">Mean Absolute Percentage Error (MAPE)</p>
                        </div>
                         <div>
                            <p className="text-4xl font-bold text-white">15.2 MW</p>
                            <p className="text-gray-400">Root Mean Square Error (RMSE)</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Forecasting;
