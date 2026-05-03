import { useState, useCallback } from 'react';

// This custom hook handles data fetching logic for all components
const useFetch = (url, initialLimit = 10) => {
  // useState is used for managing component state (data, loading, error, pagination)
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // useCallback is used for remembering the function between re-renders to prevent unnecessary effect triggers
  const fetchData = useCallback(async (page = 1, limit = initialLimit) => {
    setLoading(true);
    setError(null);
    try {
      const fetchUrl = new URL(url);
      fetchUrl.searchParams.set('page', page);
      fetchUrl.searchParams.set('limit', limit);

      const response = await fetch(fetchUrl.toString());
      const result = await response.json();

      if (result.success) {
        // Handle paginated response structure from FreeAPI
        if (result.data.data) {
          setData(result.data.data);
          setPagination({
            currentPage: result.data.page,
            totalPages: result.data.totalPages,
            hasNextPage: result.data.nextPage,
            hasPreviousPage: result.data.previousPage,
          });
        } else {
          // Fallback for single object response (like random cat)
          setData(result.data);
        }
      } else {
        throw new Error(result.message || 'Something went wrong');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url, initialLimit]);

  return { data, loading, error, pagination, fetchData };
};

export default useFetch;
