import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosClientContractor from "./interceptors/axiosClientContractor";
import toast from "react-hot-toast";
import { Button, Input } from "./index.js";

function UploadInvoice() {
  const { workOrderid } = useParams();
  const navigate = useNavigate();
  const [pdf, setPdf] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pdf) {
      toast.error("Please select a PDF file");
      return;
    }

    try {
      setSubmitting(true);
      const formData = new FormData();
      formData.append("pdf", pdf);

      await axiosClientContractor.post(
        `/postInvoice/${workOrderid}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      toast.success("Invoice submitted successfully");
      navigate("/contractor");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to submit invoice");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow"
    >
      <h2 className="text-xl font-semibold mb-4">Upload Invoice</h2>

      <Input
        type="file"
        accept="application/pdf"
        label="Invoice PDF"
        onChange={(e) => setPdf(e.target.files[0])}
      />

      <Button type="submit" disabled={submitting} className="mt-4 w-full">
        {submitting ? "Uploading..." : "Submit Invoice"}
      </Button>
    </form>
  );
}

export default UploadInvoice;
