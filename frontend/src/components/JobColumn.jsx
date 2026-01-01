import JobCard from "./JobCard";

const STATUS_COLORS = {
  "Not Assigned": "border-red-400",
  "Assigned": "border-yellow-400",
  "Review": "border-purple-400",
  "Completed": "border-green-400",
};

const JobColumn = ({ title, jobs }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-3 shadow-sm flex flex-col">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">
        {title} ({jobs.length})
      </h2>

      <div className="space-y-3 flex-1">
        {jobs.map(job => (
          <JobCard
            key={job._id}
            job={job}
            borderColor={STATUS_COLORS[title]}
          />
        ))}

        {/* EMPTY STATE */}
        {jobs.length === 0 && (
          <p className="text-xs text-gray-400 text-center mt-6">
            No jobs here
          </p>
        )}
      </div>
    </div>
  );
};

export default JobColumn;
