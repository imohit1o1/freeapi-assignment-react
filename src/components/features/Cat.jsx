import { useEffect } from 'react';
import { Cat as CatIcon, RefreshCw } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';

const Cat = () => {
  const { data, loading, error, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/cats/cat/random'
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (error) {
    return (
      <div className="container-custom py-16 text-center">
        <p className="text-red-500 font-semibold">Error: {error}</p>
        <button onClick={() => fetchData()} className="btn-primary mt-4">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container-tight py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
        <div>
          <h2 className="section-title flex items-center gap-3">
            <CatIcon className="text-forest" size={36} />
            Random Cat
          </h2>
          <p className="text-slate-600 font-medium">Meet a new feline friend</p>
        </div>
        <button
          onClick={() => fetchData()}
          className="btn-primary"
          disabled={loading}
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          Refresh Cat
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : data && (
        <div className="flex flex-col lg:flex-row items-center gap-12 py-8 max-w-6xl mx-auto">
          <div className="w-full lg:w-5/12">
            <div className="mask-blob overflow-hidden bg-slate-100 aspect-square shadow-2xl">
              <img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </div>
          <div className="w-full lg:w-7/12">
            <div className="card-elegant !p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-forest/5 rounded-bl-full -mr-16 -mt-16"></div>
              <h3 className="text-4xl font-black text-slate-900 mb-6 relative">
                {data.name}
              </h3>
              <p className="text-slate-600 leading-relaxed text-xl italic mb-10 border-l-4 border-forest/20 pl-8 py-2">
                "{data.description}"
              </p>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-4">Temperament</h4>
                <div className="flex flex-wrap gap-2">
                  {data.temperament?.split(', ').map((tag) => (
                    <span key={tag} className="bg-slate-50 border border-slate-100 px-5 py-2.5 rounded-2xl text-[11px] font-black text-slate-600 uppercase tracking-widest hover:bg-forest hover:text-white transition-all duration-300 cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cat;
