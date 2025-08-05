
import React from 'react';

interface CardProps {
    title: string;
    children: React.ReactNode;
    className?: string;
    icon?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children, className = '', icon }) => {
    return (
        <div className={`bg-brand-dark rounded-xl shadow-lg p-4 md:p-6 ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-primary">{title}</h3>
                {icon && <div className="text-primary opacity-80">{icon}</div>}
            </div>
            <div>{children}</div>
        </div>
    );
};

export default Card;
