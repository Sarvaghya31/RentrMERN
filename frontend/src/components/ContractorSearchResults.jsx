import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axiosClientContractor from "./interceptors/axiosClientContractor";
import toast from "react-hot-toast";

const ContractorSearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get("q");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axiosClientContractor.get(
          "/contractor/search",
          { params: { q: query } }
        );
        setResults(res.data.data);
      } catch (err) {
        toast.error(
          err?.response?.data?.message || "Search failed"
        );
      } finally {
        setLoading(false);
      }
    };

    if (query) fetchResults();
  }, [query]);

  if (loading) {
    return <div className="p-6 text-gray-500">Searching…</div>;
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold mb-4">
        Search results for “{query}”
      </h1>

      {results.length === 0 ? (
        <div className="text-gray-500 mt-10">
          No matching work orders found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((order) => (
            <div
              key={order._id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition border flex flex-col justify-between"
            >
              <div>
                <h3 className="font-medium text-gray-800">
                  {order.title}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                  {order.description}
                </p>

                <div className="mt-3 text-xs text-gray-400">
                  {order.domain}
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(`/contractor/apply/${order._id}`)
                }
                className="mt-4 bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700"
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContractorSearchResults;
