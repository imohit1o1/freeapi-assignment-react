import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination) return null;
  
  const { currentPage, totalPages, hasNextPage, hasPreviousPage } = pagination;

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 mt-16 mb-12">
      <button
        className={`btn-freeapi-secondary flex items-center gap-2 py-2 px-4 text-sm ${
          !hasPreviousPage ? 'opacity-30 cursor-not-allowed grayscale' : 'hover:bg-forest-50'
        }`}
        disabled={!hasPreviousPage}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Previous</span>
      </button>
      
      <div className="flex items-center gap-2">
        <div className="bg-forest-50 border border-forest-100 px-4 py-2 rounded-lg text-sm font-bold text-forest-900">
          Page {currentPage} <span className="text-forest-900/40 mx-1">of</span> {totalPages}
        </div>
      </div>

      <button
        className={`btn-freeapi-secondary flex items-center gap-2 py-2 px-4 text-sm ${
          !hasNextPage ? 'opacity-30 cursor-not-allowed grayscale' : 'hover:bg-forest-50'
        }`}
        disabled={!hasNextPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default Pagination;
