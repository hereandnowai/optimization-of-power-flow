
import React, { useState } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Forecasting from './components/Forecasting';
import Optimization from './components/Optimization';
import Simulation from './components/Simulation';
import Reporting from './components/Reporting';

const App: React.FC = () => {
    const [view, setView] = useState<View>('dashboard');

    const renderView = () => {
        switch (view) {
            case 'dashboard':
                return <Dashboard />;
            case 'forecasting':
                return <Forecasting />;
            case 'optimization':
                return <Optimization />;
            case 'simulation':
                return <Simulation />;
            case 'reporting':
                return <Reporting />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <div className="bg-secondary text-gray-200 font-sans min-h-screen flex flex-col">
            <div className="flex flex-1 overflow-hidden">
                <Sidebar activeView={view} setView={setView} />
                <div className="flex flex-col flex-1">
                    <Header />
                    <main className="flex-1 p-6 lg:p-8 overflow-y-auto bg-secondary">
                        {renderView()}
                    </main>
                    <Footer />
                </div>
            </div>
        </div>
    );
};

export default App;
