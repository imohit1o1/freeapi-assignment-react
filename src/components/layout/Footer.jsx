const Footer = () => {
  return (
    <footer className="bg-beige-100/50 text-forest-900/60 py-16 mt-20 border-t border-forest-900/5">
      <div className="container-freeapi flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold tracking-tight mb-2 text-forest-900/80">
            FreeAPI <span className="text-forest-500 font-medium">Explorer</span>
          </h2>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">
            ChaiCode Cohort • Learning React
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
          <p className="font-medium text-xs tracking-tight">&copy; {new Date().getFullYear()} All rights reserved</p>
          <div className="h-px w-8 bg-forest-500/20"></div>
          <p className="text-forest-500/80 font-bold text-[9px] uppercase tracking-[0.4em]">
            Empowered by FreeAPI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
