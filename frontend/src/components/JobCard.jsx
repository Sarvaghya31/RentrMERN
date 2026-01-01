import { useNavigate } from "react-router-dom";

const JobCard = ({ job, borderColor }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`showJob/${job._id}`)}
      className={`cursor-pointer bg-white p-4 rounded-md shadow hover:shadow-md transition border-l-4 ${borderColor}`}
    >
      <h3 className="font-medium text-gray-800">
        {job.title}
      </h3>

      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
        {job.description}
      </p>
    </div>
  );
};

export default JobCard;
