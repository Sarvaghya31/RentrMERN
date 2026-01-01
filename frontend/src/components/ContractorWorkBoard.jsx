import { useEffect, useState } from "react";
import axiosClientContractor from "./interceptors/axiosClientContractor";
import WorkOrderColumn from "./WorkOrderColumn";

const ContractorWorkBoard = () => {
  const [workOrders, setWorkOrders] = useState({
    APPLIED: [],
    ASSIGNED: [],
    PROCEED: [],
    COMPLETED: [],
  });

  useEffect(() => {
    const fetchWorkOrders = async () => {
      const res = await axiosClientContractor.get("/contractor/workorders");
      setWorkOrders(res.data.data);
    };

    fetchWorkOrders();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        My Work Orders
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <WorkOrderColumn title="Applied" status="APPLIED" orders={workOrders.APPLIED} />
        <WorkOrderColumn title="Assigned" status="ASSIGNED" orders={workOrders.ASSIGNED} />
        <WorkOrderColumn title="Proceed" status="PROCEED" orders={workOrders.PROCEED} />
        <WorkOrderColumn title="Completed" status="COMPLETED" orders={workOrders.COMPLETED} />
      </div>
    </div>
  );
};

export default ContractorWorkBoard;
