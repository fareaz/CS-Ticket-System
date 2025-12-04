import React from "react";
import { toast } from "react-toastify";

const Task = ({ value, setValue }) => {
  const inProgress = value.filter(item => item.status === "In-Progress");

  const handleResolve = (id) => {
    const task = inProgress.find(pro => pro.id === id);
    if (!task) return;
    const data =pros =>
      pros.map(item => (item.id === id ? { ...item, status: "Resolved" } : item))
    setValue(data
    );
    toast.success(`"${task.title}" Resolved `);
  };

  return (
    <div className="mb-5 text-black">
      <h3 className="font-bold text-black mb-2">Task Status</h3>
      <div>
        {inProgress.length === 0 ? (
          <p className="text-gray-500">Select a ticket to add to Task Status</p>
        ) : (
          inProgress.map(task => (
            <div key={task.id} className="bg-[#ffffff] rounded-sm p-1 mb-2">
              <h2 className="font-semibold mb-1">{task.title}</h2>
              <button
                onClick={() => handleResolve(task.id)}
                className="btn btn-block border-none bg-[#02A53B] text-white font-bold"
              >
                Complete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Task;
