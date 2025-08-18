import React, { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';
import TrueFocus from '../TrueFocus/TrueFocus';
import { useTheme } from '../../contexts/ThemeContext';

const HeaderThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-3 rounded-lg transition-colors duration-200 focus:outline-none ${theme === 'dark' ? 'text-white hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'}`}
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        // Moon icon for dark mode
        <svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"
            clipRule="evenodd"
          />
        </svg>
      ) : (
        // Sun icon for light mode
        <svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
};

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? theme === 'dark' 
            ? 'backdrop-blur-lg border-b border-gray-800/20' 
            : 'backdrop-blur-lg border-b border-gray-200/15'
          : theme === 'dark'
            ? 'bg-dark-bg/95'
            : 'bg-light-bg/60'
      }`}
      style={{
        backgroundColor: isScrolled 
          ? theme === 'dark' 
            ? 'rgba(17, 17, 17, 0.7)' // dark-bg with 70% opacity
            : 'rgba(245, 245, 247, 0.4)' // light-bg with 40% opacity for more translucency
          : undefined
      }}
    >
      <div className="flex items-center justify-between px-6 py-6 h-20">
        {/* Left side - TrueFocus component */}
        <div className="flex items-center">
          <TrueFocus 
            sentence="Zenith: The Art of Focused Work"
            blurAmount={6}
            borderColor="#8B5CF6"
            glowColor="rgba(139, 92, 246, 0.6)"
            animationDuration={0.3}
            textSize="text-2xl md:text-3xl lg:text-4xl"
            compact={true}
            textColor={theme === 'dark' ? 'text-white' : 'text-gray-900'}
          />
        </div>
        
        {/* Right side - Icons */}
        <div className="flex items-center space-x-1">
          <HeaderThemeToggle />
          <a 
            href="https://github.com/SohamDarekar" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`p-3 rounded-lg transition-colors duration-200 ${theme === 'dark' ? 'text-white hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'}`}
            aria-label="GitHub"
          >
            <FiGithub size={24} />
          </a>
          <a 
            href="https://www.linkedin.com/in/sohamdarekar/" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`p-3 rounded-lg transition-colors duration-200 ${theme === 'dark' ? 'text-white hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'}`}
            aria-label="LinkedIn"
          >
            <FiLinkedin size={24} />
          </a>
          <a 
            href="https://x.com/SohamDarekar_" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`p-3 rounded-lg transition-colors duration-200 ${theme === 'dark' ? 'text-white hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'}`}
            aria-label="Twitter/X"
          >
            <FaXTwitter size={24} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
