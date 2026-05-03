import { Link } from 'react-router-dom';
import { TreePine } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-beige-50/90 backdrop-blur-sm sticky top-0 z-50 border-b border-forest-900/5">
      <div className="container-freeapi py-5 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-forest-900/80 hover:text-forest-900 transition-colors">
          <TreePine className="text-forest-500/80" size={20} />
          <span className="tracking-tight uppercase">FreeAPI</span>
        </Link>
        
        <button className="btn-freeapi-primary text-[10px] uppercase tracking-widest px-6 py-2.5">
          Get started
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
