import { useEffect } from 'react';
import { Quote, RefreshCw } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';
import Pagination from '../common/Pagination';

const Quotes = () => {
  const { data, loading, error, pagination, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/quotes',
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
            <Quote className="text-forest" size={36} />
            Inspirational Quotes
          </h2>
          <p className="text-slate-600 font-medium">Wisdom from through the ages</p>
        </div>
        <button
          onClick={() => fetchData(pagination.currentPage)}
          className="btn-primary"
          disabled={loading}
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          Refresh Quotes
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
            {data.map((quote) => (
              <div key={quote.id} className="card-elegant group flex flex-col justify-between h-full relative overflow-hidden !p-8">
                <div className="absolute -top-4 -left-4 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-500">
                  <Quote size={120} className="text-forest" />
                </div>
                <div className="relative z-10">
                  <p className="text-xl md:text-2xl text-slate-700 mb-10 leading-relaxed font-medium">
                    "{quote.content}"
                  </p>
                </div>
                <div className="mt-auto relative z-10 flex items-center justify-end gap-3">
                  <div className="h-[2px] w-8 bg-forest/20"></div>
                  <p className="text-right font-black text-forest uppercase tracking-[0.15em] text-[11px]">
                    {quote.author}
                  </p>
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

export default Quotes;
