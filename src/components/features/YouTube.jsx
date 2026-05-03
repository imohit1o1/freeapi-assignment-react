import { useEffect } from 'react';
import { Video, RefreshCw, PlayCircle } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';
import Pagination from '../common/Pagination';

const YouTube = () => {
  const { data, loading, error, pagination, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/youtube/videos',
    9
  );

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (error) {
    return (
      <div className="container-freeapi py-16 text-center">
        <p className="text-red-500 font-semibold mb-4">Error: {error}</p>
        <button onClick={() => fetchData()} className="btn-freeapi-primary">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-bold text-forest-900 flex items-center gap-3 mb-2">
            <Video className="text-forest-500" size={28} />
            YouTube Videos
          </h2>
          <p className="text-forest-900/50 font-medium">Explore trending videos from the digital stream</p>
        </div>
        <button
          onClick={() => fetchData(pagination.currentPage)}
          className="btn-freeapi-primary flex items-center gap-2"
          disabled={loading}
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          Fetch New Content
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((video) => (
              <div key={video.items.id} className="card-freeapi group flex flex-col h-full overflow-hidden bg-beige-50">
                <div className="relative mb-5 overflow-hidden rounded-xl">
                  <div className="aspect-video bg-forest-50">
                    <img
                      src={video.items.snippet.thumbnails.high.url}
                      alt={video.items.snippet.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-forest-900/20 backdrop-blur-[2px]">
                    <PlayCircle className="text-beige-50" size={48} />
                  </div>
                </div>
                <div className="flex flex-col flex-grow px-1">
                  <h3 className="font-bold text-lg line-clamp-2 mb-4 text-forest-900 leading-tight">
                    {video.items.snippet.title}
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-forest-100/50">
                    <p className="text-forest-500 font-bold text-xs">
                      {video.items.snippet.channelTitle}
                    </p>
                    <span className="text-[10px] font-medium text-forest-900/40 uppercase">
                      {new Date(video.items.snippet.publishedAt).toLocaleDateString()}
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

export default YouTube;
