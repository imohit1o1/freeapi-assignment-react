import { useEffect } from 'react';
import { MessageSquare, RefreshCw } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';
import Pagination from '../common/Pagination';

const Jokes = () => {
  const { data, loading, error, pagination, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/randomjokes',
    9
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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="section-title flex items-center gap-3">
            <MessageSquare className="text-forest" size={36} />
            Random Jokes
          </h2>
          <p className="text-slate-600 font-medium">Lighten up with some Chuck Norris facts</p>
        </div>
        <button
          onClick={() => fetchData(pagination.currentPage)}
          className="btn-primary"
          disabled={loading}
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          Refresh Jokes
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
            {data.map((joke) => (
              <div key={joke.id} className="card-elegant group flex flex-col justify-center min-h-[200px] relative overflow-hidden text-center !p-10 transition-all duration-500 hover:shadow-2xl">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-forest transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                <p className="font-bold text-xl text-slate-800 leading-relaxed relative z-10">
                  "{joke.content}"
                </p>
                <div className="absolute -bottom-2 -right-2 opacity-[0.05] group-hover:opacity-10 transition-opacity duration-500">
                  <MessageSquare size={80} className="text-forest" />
                </div>
              </div>
            ))}
          </div>
          <Pagination pagination={pagination} onPageChange={fetchData} />
        </>
      )}
    </div>
  );
};

export default Jokes;
