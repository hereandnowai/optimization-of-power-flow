
import React from 'react';
import { BRAND_INFO, SocialIcons } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-dark text-gray-400 p-5 text-center mt-auto flex-shrink-0">
            <div className="flex justify-center items-center space-x-5 mb-4">
                <a href={BRAND_INFO.socialMedia.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SocialIcons.Linkedin /></a>
                <a href={BRAND_INFO.socialMedia.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SocialIcons.Github /></a>
                <a href={BRAND_INFO.socialMedia.x} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SocialIcons.X /></a>
                <a href={BRAND_INFO.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SocialIcons.Youtube /></a>
                <a href={BRAND_INFO.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SocialIcons.Instagram /></a>
                <a href={BRAND_INFO.socialMedia.blog} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><SocialIcons.Blog /></a>
            </div>
            <p className="text-sm mb-2 italic">"{BRAND_INFO.slogan}"</p>
            <p className="text-sm font-semibold mb-2 text-gray-300">Developed by Sivakumar Pandian [ AI Products Engineering Team ]</p>
            <p className="text-xs">&copy; {new Date().getFullYear()} {BRAND_INFO.organizationShortName}. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
