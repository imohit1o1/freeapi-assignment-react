import { Link } from 'react-router-dom';
import { 
  Video, 
  ShoppingBag, 
  Quote, 
  MessageSquare, 
  Cat, 
  Utensils, 
  Users,
  ArrowRight,
  ExternalLink,
  Layers,
  UserCircle,
  ShieldCheck
} from 'lucide-react';

const features = [
  { name: 'YouTube', path: '/youtube', icon: Video, desc: 'Explore trending videos and content streams' },
  { name: 'Products', path: '/products', icon: ShoppingBag, desc: 'Browse the random product catalog' },
  { name: 'Quotes', path: '/quotes', icon: Quote, desc: 'Daily dose of inspirational wisdom' },
  { name: 'Jokes', path: '/jokes', icon: MessageSquare, desc: 'Chuck Norris facts and community jokes' },
  { name: 'Cats', path: '/cats', icon: Cat, desc: 'Meet your random feline companions' },
  { name: 'Meals', path: '/meals', icon: Utensils, desc: 'Discover global recipes and cuisines' },
  { name: 'Users', path: '/users', icon: Users, desc: 'View detailed random user profiles' },
];

const Home = () => {
  return (
    <div className="flex flex-col gap-16 py-8 md:py-12">
      {/* Condensed Hero Section */}
      <section className="text-center max-w-4xl mx-auto flex flex-col items-center gap-6 py-4">
        <div className="flex items-center gap-3 px-3 py-1 bg-forest-900/5 border border-forest-900/5 rounded-full text-forest-900/40 text-[10px] font-bold uppercase tracking-[0.2em]">
          <Layers size={12} className="text-forest-500/50" />
          <span>ChaiCode Cohort • Learning React</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-forest-900/90 leading-tight">
          Mastering API-Driven <br />
          <span className="text-forest-500/80">React Interfaces</span>
        </h1>

        <p className="text-base md:text-lg text-forest-900/50 font-medium max-w-2xl leading-relaxed">
          In this assignment, you'll transform API documentation into clean, structured user interfaces. 
          Analyze response structures, design intuitive layouts, and build professional React applications 
           that display data with absolute clarity.
        </p>

        <div className="flex items-center gap-4">
          <a href="#explore" className="btn-freeapi-primary px-6 py-2.5 text-xs uppercase tracking-widest">
            Start Building
          </a>
          <a 
            href="https://freeapi.app" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 text-forest-900/40 hover:text-forest-900 font-bold transition-colors text-xs"
          >
            Review Docs <ExternalLink size={14} />
          </a>
        </div>
      </section>

      {/* Direct Grid Section */}
      <section id="explore" className="w-full">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-forest-900/5 pb-6">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-bold text-forest-900/80 mb-2 tracking-tight">Structured Data Hub</h2>
              <p className="text-sm text-forest-900/40 font-medium leading-relaxed">
                Rendered with visual clarity and data integrity across {features.length} active endpoints.
              </p>
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-forest-500/40 bg-beige-100/40 px-3 py-1.5 rounded-lg border border-forest-900/5">
              Assignment Module
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link 
                key={feature.name} 
                to={feature.path}
                className="card-freeapi group flex flex-col gap-4 !p-6"
              >
                <div className="p-3 bg-beige-50 rounded-xl w-fit text-forest-500/60 group-hover:bg-forest-500 group-hover:text-beige-50 transition-all duration-500 border border-forest-900/5">
                  <feature.icon size={24} />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold text-forest-900/80 tracking-tight group-hover:text-forest-500 transition-colors">
                    {feature.name}
                  </h3>
                  <p className="text-xs text-forest-900/40 font-medium leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-forest-500/40 group-hover:text-forest-500 transition-colors">
                  Open Module <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Footer Section */}
      <section className="py-12 border-t border-forest-900/5 max-w-2xl">
        <div className="flex flex-col gap-6">
          <h4 className="text-xl font-bold text-forest-900/70 tracking-tight">Assignment Objectives</h4>
          <ul className="flex flex-col gap-3">
            {[
              "Understand API response structures for reliable data rendering",
              "Design a clean, modern UI prioritizing information hierarchy",
              "Implement robust fetching and error handling with React Hooks",
              "Adhere strictly to professional brand guidelines"
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-3 text-forest-900/40 font-medium text-sm leading-relaxed">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-forest-500/30 shrink-0"></div>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Home;
