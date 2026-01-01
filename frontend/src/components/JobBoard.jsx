import { useEffect, useState } from "react";
import axiosClientAgent from "./interceptors/axiosClientAgent";
import JobColumn from "./JobColumn";
import toast from "react-hot-toast";
const JobBoard = () => {
  const [jobs, setJobs] = useState({
    NOT_ASSIGNED: [],
    ASSIGNED: [],
    REVIEW: [],
    COMPLETED: [],
  });

  useEffect(() => {
    const fetchJobs = async () => {
    try{
      const res = await axios.get("/agent/fetchJobs");
      setJobs(res.data.data);
    }
    catch(err)
    {
     toast.error("Something went wrong")
    }
    };
    fetchJobs();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Job Orders</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <JobColumn title="Not Assigned" jobs={jobs.NOT_ASSIGNED} />
        <JobColumn title="Assigned" jobs={jobs.ASSIGNED} />
        <JobColumn title="Review" jobs={jobs.REVIEW} />
        <JobColumn title="Completed" jobs={jobs.COMPLETED} />
      </div>
    </div>
  );
};

export default JobBoard;
