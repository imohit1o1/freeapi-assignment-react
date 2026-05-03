import { useEffect } from 'react';
import { Utensils, RefreshCw } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';
import Pagination from '../common/Pagination';

const Meals = () => {
  const { data, loading, error, pagination, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/meals',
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
            <Utensils className="text-forest" size={36} />
            Delicious Meals
          </h2>
          <p className="text-slate-600 font-medium">Recipes from around the world</p>
        </div>
        <button
          onClick={() => fetchData(pagination.currentPage)}
          className="btn-primary"
          disabled={loading}
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          Refresh Meals
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
            {data.map((meal) => (
              <div key={meal.idMeal} className="card-elegant group flex flex-col h-full !p-4">
                <div className="mask-blob overflow-hidden mb-4 bg-slate-100 aspect-square">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="flex flex-col flex-grow px-2 pb-2">
                  <h3 className="font-bold text-lg mb-4 text-slate-900 group-hover:text-forest transition-colors duration-300">
                    {meal.strMeal}
                  </h3>
                  <div className="mt-auto">
                    <span className="inline-block bg-forest/5 text-forest text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-forest/10">
                      {meal.strCategory}
                    </span>
                  </div>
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

export default Meals;
