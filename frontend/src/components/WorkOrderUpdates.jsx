import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClientAgent from "./interceptors/axiosClientAgent";
import axiosClientContractor from "./interceptors/axiosClientContractor";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

const WorkOrderUpdates = () => {
  const { workOrderid} = useParams();
  const navigate = useNavigate();
  const [updates, setUpdates] = useState([]);
  const [workOrder, setWorkOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAgent = useSelector((state) => state.auth.isAgent);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const res = isAgent
          ? await axiosClientAgent.get(`/showWorkOrder/${workOrderid}`)
          : await axiosClientContractor.get(`/showWorkOrder/${workOrderid}`);

        setUpdates(res.data.data.updates);
        setWorkOrder(res.data.data.workOrder);
      } catch (err) {
        toast.error(
          err?.response?.data?.message || "Failed to load updates"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUpdates();
  }, [workOrderid, isAgent]);

  const handleApprove = async () => {
    try {
      await axiosClientAgent.post(`/approve/${workOrderid}`, { choice: "YES" });
      toast.success("Update approved");
      setUpdates((prev) => [...prev]);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Approval failed"
      );
    }
  };

  const handleDisapprove = async () => {
    try {
      await axiosClientAgent.post(`/approve/${workOrderid}`, { choice: "NO" });
      toast.success("Update disapproved");
      setUpdates((prev) => [...prev]);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Disapproval failed"
      );
    }
  };

  const handleUploadNavigate = () => {
    if (!workOrder) return;

    if (workOrder.status === "ASSIGNED") {
      navigate(`/contractor/uploadPlan/${workOrderid}`);
    } else if (workOrder.status === "PROCEED") {
      navigate(`/contractor/uploadInvoice/${workOrderid}`);
    } else {
      toast.error("Upload not allowed in current state");
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading updates...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Work Order Updates
      </h1>

      {updates.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          No updates yet.
        </div>
      ) : (
        <div className="space-y-4">
          {updates.map((update, index) => {
            const showAgentActions =
              isAgent &&
              index === 0 &&
              update.intendedFor === "AGENT";

            const showContractorUpload =
              !isAgent &&
              index === 0 &&
              update.intendedFor === "CONTRACTOR";

            return (
              <div
                key={update._id}
                className="bg-white border rounded-lg shadow-sm p-4 hover:bg-gray-50 transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-800">
                      {update.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(update.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {update.pdf && (
                      <a
                        href={update.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Download PDF
                      </a>
                    )}

                    {showAgentActions && (
                      <>
                        <button
                          onClick={handleApprove}
                          className="px-3 py-1 text-xs rounded bg-green-600 text-white hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={handleDisapprove}
                          className="px-3 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700"
                        >
                          Disapprove
                        </button>
                      </>
                    )}

                    {showContractorUpload && (
                      <button
                        onClick={handleUploadNavigate}
                        className="px-3 py-1 text-xs rounded bg-blue-600 text-white hover:bg-blue-700"
                      >
                        Upload PDF
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WorkOrderUpdates;
