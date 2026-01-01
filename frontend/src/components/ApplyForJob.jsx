import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axiosClientContractor from "./interceptors/axiosClientContractor";
import toast from "react-hot-toast";

const ApplyForJob = () => {
  const { id } = useParams(); // job id
  const navigate = useNavigate();

  const [pdf, setPdf] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!pdf) {
      toast.error("Please upload a PDF file");
      return;
    }

    if (pdf.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      return;
    }

    try {
      setSubmitting(true);

      const formData = new FormData();
      formData.append("pdf", pdf);

      await axiosClientContractor.post(
        `/applyForJob/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Applied successfully");
      navigate("/contractor/dashboard");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to apply"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-20 bg-white p-6 rounded shadow">
      <h1 className="text-xl font-semibold mb-4">
        Apply for Job
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setPdf(e.target.files[0])}
          className="block w-full text-sm"
        />

        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
};

export default ApplyForJob;
