import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto py-4">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-gray-500">
          PokeClicker Save Editor &copy; {new Date().getFullYear()} – Hecho con <Heart className="inline-block w-4 h-4 text-red-500 fill-red-500" /> para la comunidad
        </p>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <a
            href="https://www.pokeclicker.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
          >
            PokeClicker
          </a>
          <span>|</span>
          <a
            href="https://github.com/Jagudelo-dev/pokeclicker-save-editor"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;