import WorkOrderCard from "./WorkOrderCard";

const STATUS_COLORS = {
  APPLIED: "border-yellow-400",
  ASSIGNED: "border-blue-400",
  PROCEED: "border-purple-400",
  COMPLETED: "border-green-400",
};

const WorkOrderColumn = ({ title, status, orders }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-3 shadow-sm flex flex-col">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">
        {title} ({orders.length})
      </h2>

      <div className="space-y-3 flex-1">
        {orders.length === 0 && (
          <p className="text-xs text-gray-400 text-center mt-6">
            No work orders
          </p>
        )}

        {orders.map((order) => (
          <WorkOrderCard
            key={order._id}
            order={order}
            borderColor={STATUS_COLORS[status]}
          />
        ))}
      </div>
    </div>
  );
};

export default WorkOrderColumn;
