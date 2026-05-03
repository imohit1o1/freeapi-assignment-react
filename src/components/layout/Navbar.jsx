import { Link } from 'react-router-dom';
import { TreePine, LogOut, UserCircle } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="bg-beige-50/90 backdrop-blur-sm sticky top-0 z-50 border-b border-forest-900/5">
      <div className="container-freeapi py-5 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-forest-900/80 hover:text-forest-900 transition-colors">
          <TreePine className="text-forest-500/80" size={20} />
          <span className="tracking-tight uppercase">FreeAPI</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-forest-900/5 rounded-lg border border-forest-900/5">
            <UserCircle className="text-forest-500/60" size={16} />
            <span className="text-xs font-bold text-forest-900/60 uppercase tracking-widest">
              {user.username}
            </span>
          </div>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-forest-500 hover:text-forest-900 transition-colors"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
