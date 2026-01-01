import { useState } from "react";
import { useForm } from "react-hook-form";
import { Input, Select, Button } from "./index.js";
import axiosClientAgent from "./interceptors/axiosClientAgent";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const PostJob = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);

      await axiosClientAgent.post("/submitJob", {
        title: data.title,
        description: data.description,
        domain: data.domain,
      });

      toast.success("Job posted successfully");
      navigate("/agent");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to post job"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl mx-auto mt-10 p-6 bg-white border rounded-lg shadow"
    >
      <h1 className="text-2xl font-semibold mb-6">
        Post New Job
      </h1>

      <Input
        label="Job Title"
        type="text"
        placeholder="Enter job title"
        className="mb-4"
        {...register("title", { required: "Title is required" })}
        error={errors.title?.message}
      />

      <Input
        label="Description"
        type="text"
        placeholder="Describe the job"
        className="mb-4"
        {...register("description", { required: "Description is required" })}
        error={errors.description?.message}
      />

      <Select
        label="Domain"
        options={["Civil", "Electrical", "Software", "Hardware"]}
        className="mb-6"
        {...register("domain", { required: "Domain is required" })}
        error={errors.domain?.message}
      />

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? "Posting..." : "Post Job"}
      </Button>
    </form>
  );
};

export default PostJob;
