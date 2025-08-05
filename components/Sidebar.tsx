
import React from 'react';
import { View } from '../types';
import { BRAND_INFO, NAV_ITEMS } from '../constants';

interface SidebarProps {
    activeView: View;
    setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setView }) => {
    return (
        <aside className="w-20 lg:w-64 bg-brand-dark p-2 lg:p-4 flex-shrink-0 flex flex-col justify-between transition-all duration-300">
           <div>
            <nav className="space-y-2 mt-4">
                {NAV_ITEMS.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setView(item.id)}
                        title={item.label}
                        className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-all duration-200 group ${
                            activeView === item.id
                                ? 'bg-secondary text-primary shadow-inner'
                                : 'text-gray-300 hover:bg-secondary hover:text-white'
                        }`}
                    >
                        <div className="w-6 h-6">{item.icon}</div>
                        <span className="font-semibold hidden lg:inline">{item.label}</span>
                    </button>
                ))}
            </nav>
           </div>
           
            <div className="mt-8 p-2 lg:p-4 bg-secondary rounded-lg text-center hidden lg:block">
                 <img src={BRAND_INFO.chatbot.avatar} alt="Caramel AI" className="w-20 h-20 rounded-full mx-auto border-4 border-primary mb-3 shadow-lg"/>
                 <h3 className="font-bold text-primary">Caramel AI</h3>
                 <p className="text-xs text-gray-400 mt-1">Your smart grid co-pilot. Ready to assist.</p>
            </div>
        </aside>
    );
};

export default Sidebar;
