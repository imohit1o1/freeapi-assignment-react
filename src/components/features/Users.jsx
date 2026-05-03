import { useEffect } from 'react';
import { Users as UsersIcon, RefreshCw, Mail, MapPin } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../common/Loader';
import Pagination from '../common/Pagination';

const Users = () => {
  const { data, loading, error, pagination, fetchData } = useFetch(
    'https://api.freeapi.app/api/v1/public/randomusers',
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
            <UsersIcon className="text-forest-500" size={28} />
            Random Users
          </h2>
          <p className="text-forest-900/50 font-medium">Profiles of people from around the globe</p>
        </div>
        <button
          onClick={() => fetchData(pagination.currentPage)}
          className="btn-freeapi-primary flex items-center gap-2"
          disabled={loading}
        >
          <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          Refresh Community
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((user) => (
              <div key={user.id} className="card-freeapi flex flex-col items-center text-center group">
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-forest-100 group-hover:border-forest-500 transition-colors duration-500">
                    <img
                      src={user.picture.large}
                      alt={`${user.name.first} ${user.name.last}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
                <h3 className="font-bold text-xl mb-1 text-forest-900">
                  {user.name.first} {user.name.last}
                </h3>
                <div className="flex items-center gap-2 text-forest-900/60 text-sm mb-6">
                  <Mail size={14} className="text-forest-500" />
                  <span className="truncate max-w-[180px]">{user.email}</span>
                </div>
                <div className="mt-auto pt-4 border-t border-forest-100/50 w-full flex items-center justify-center gap-2">
                  <MapPin size={12} className="text-forest-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-forest-900/40">
                    {user.location.city}, {user.location.country}
                  </span>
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

export default Users;
