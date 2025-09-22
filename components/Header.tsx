import React from 'react';
import { Settings } from 'lucide-react';

interface HeaderProps {
    onSwitchToSetup?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSwitchToSetup }) => {
  return (
    <header className="bg-white shadow-none">
      <div className="max-w-screen-2xl mx-auto py-3 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold leading-tight text-gray-900">
          Caisse Scolaire
        </h1>
        {onSwitchToSetup && (
            <button
                onClick={onSwitchToSetup}
                className="flex items-center gap-2 bg-slate-100 text-slate-700 font-semibold px-4 py-3 rounded-lg hover:bg-slate-200 transition-colors duration-300 text-xs"
            >
                <Settings className="size-5"/>
                Gérer les Produits
            </button>
        )}
      </div>
    </header>
  );
};

export default Header;