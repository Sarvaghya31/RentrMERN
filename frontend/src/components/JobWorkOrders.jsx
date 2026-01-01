import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axiosClientAgent from "./interceptors/axiosClientAgent";
import toast from "react-hot-toast";

const JobWorkOrders = () => {
  const { jobid } = useParams();
  const [workOrders, setWorkOrders] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    const fetchWorkOrders = async () => {
      try {
        const res = await axios.get(`/showJob/${jobid}`);
        setWorkOrders(res.data.data);
      } catch (err) {
        toast.error("Unable to fetch the workOrders")
      } finally {
        setLoading(false);
      }
    };

    fetchWorkOrders();
  }, [jobid]);

  const handleAccept = async (workOrderId) => {
    try {
      await axios.post(`/assignJob/${jobid}/${workOrderId}`);

      toast.success("Work order accepted and assigned");
    } catch (err) {
      console.error(err);
      toast.error("Failed to accept work order");
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading work orders...
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Work Orders for Job
      </h1>

      {workOrders.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          No work orders submitted yet.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-100 text-sm text-gray-600">
              <tr>
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Description</th>
                <th className="px-4 py-3 text-left">Contractor</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {workOrders.map((wo) => (
                <tr
                  key={wo._id}
                  className="border-t hover:bg-gray-50 text-sm"
                >
                  <td className="px-4 py-3 font-medium text-blue-600 hover:underline">
                    <Link to={`/agent/updates/${wo._id}`}>
                      {wo.title}
                    </Link>
                  </td>

                  <td className="px-4 py-3 max-w-xs truncate">
                    {wo.description}
                  </td>

                  <td className="px-4 py-3">
                    {wo.contractor?.name || "—"}
                  </td>

                  <td className="px-4 py-3 text-center">
                    {wo.status === "ASSIGNED" ? (
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleAccept(wo._id)}
                          className="px-3 py-1 text-xs rounded bg-green-600 text-white hover:bg-green-700"
                        >
                          Accept
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default JobWorkOrders;
