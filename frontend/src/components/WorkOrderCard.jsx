import { Link } from "react-router-dom";

const WorkOrderCard = ({ order, borderColor }) => {
  return (
    <Link
      to={`updates/${order._id}`}
      className={`block bg-white p-4 rounded-md shadow hover:shadow-md transition border-l-4 ${borderColor}`}
    >
      <h3 className="font-medium text-gray-800">
        {order.title}
      </h3>

      <p className="text-sm text-gray-500 mt-1 line-clamp-2">
        {order.description}
      </p>

      <div className="mt-3 text-xs text-gray-400 flex justify-between">
        <span>Status: {order.status}</span>
        <span>
          {new Date(order.createdAt).toLocaleDateString()}
        </span>
      </div>
    </Link>
  );
};

export default WorkOrderCard;
