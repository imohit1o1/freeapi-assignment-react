import { useEffect } from 'react';
import { ShoppingBag, RefreshCw, Star, Tag } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';
import Pagination from '../common/Pagination';

const Products = () => {
  const { data, loading, error, pagination, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/randomproducts',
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
    <div className="container-custom py-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
        <div>
          <h2 className="section-title flex items-center gap-4">
            <span className="p-3 bg-forest/10 rounded-2xl text-forest">
              <ShoppingBag size={32} />
            </span>
            Marketplace
          </h2>
          <p className="text-forest-dark/60 font-medium text-lg">Curated products from our natural selection</p>
        </div>
        <button
          onClick={() => fetchData(pagination.currentPage)}
          className="btn-primary"
          disabled={loading}
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
          Refresh Collection
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
            {data.map((product) => (
              <div key={product.id} className="card-nature group flex flex-col h-full overflow-hidden">
                <div className="relative mb-6">
                  <div className="mask-leaf overflow-hidden bg-forest/5 aspect-square flex items-center justify-center p-8">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-forest/10 flex items-center gap-1 shadow-sm">
                    <Star size={14} className="text-forest fill-forest" />
                    <span className="text-xs font-black text-forest-dark">{product.rating}</span>
                  </div>
                </div>
                <div className="flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <Tag size={12} className="text-forest" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-forest/60">{product.category}</span>
                  </div>
                  <h3 className="font-black text-2xl mb-3 text-forest-dark group-hover:text-forest transition-colors duration-300">
                    {product.title}
                  </h3>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-forest font-black text-3xl">
                      ${product.price}
                    </span>
                    <span className="text-forest-dark/30 line-through text-sm font-bold">
                      ${(product.price * 1.2).toFixed(2)}
                    </span>
                  </div>
                  <p className="text-forest-dark/60 text-sm font-medium line-clamp-2 leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <button className="btn-ghost mt-auto w-full justify-center">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Pagination pagination={pagination} onPageChange={fetchData} />
          </div>
        </>
      )}
    </div>
  );
};

export default Products;
