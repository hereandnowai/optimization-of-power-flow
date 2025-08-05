
import React from 'react';
import { BRAND_INFO } from '../constants';

const Header: React.FC = () => {
    return (
        <header className="bg-brand-dark shadow-md flex items-center justify-between p-4 sticky top-0 z-40 flex-shrink-0">
            <div className="flex items-center space-x-4">
                <img src={BRAND_INFO.logo.title} alt="HERE AND NOW AI Logo" className="h-10 sm:h-12" />
                <div className='hidden sm:block border-l-2 border-secondary h-12'></div>
                <h1 className="text-lg md:text-2xl font-bold text-primary tracking-wider">
                    Power Flow Optimization
                </h1>
            </div>
            <div className="flex items-center space-x-3">
                 <img src={BRAND_INFO.chatbot.face} alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-primary" />
                 <span className="hidden md:block font-semibold text-gray-200">Operator</span>
            </div>
        </header>
    );
};

export default Header;
