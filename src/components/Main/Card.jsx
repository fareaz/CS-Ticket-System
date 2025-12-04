import React from "react";
import Calendar from "../../assets/date.png";
import { toast } from "react-toastify";

const Card = ({ info, setValue }) => {
  const nextStatus = (status) => {
    if (status === "Open") return "In-Progress";
  };
  const handleClick = () => {
    if (info.status === "In-Progress") {
      toast.warning(`"${info.title}" is already In-Progress`);
      return;
    }
    if (info.status == "Open") {
      const newStatus = nextStatus(info.status);

      setValue((prev) =>
        prev.map((item) =>
          item.id === info.id ? { ...item, status: newStatus } : item
        )
      );
      toast.info(`"${info.title}" moved to In-Progress `);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="p-3 bg-white rounded-lg cursor-pointer"
    >
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-black text-sm">{info.title}</h2>
        <span
          className={`text-[10px] md:text-[16px] font-semibold py-0.5 px-1 shadow rounded-xl mr-2 block
            ${
              info.status === "Open"
                ? "bg-red-100 text-red-500"
                : "bg-yellow-100 text-yellow-600"
            }`}
        >
          {info.status}
        </span>
      </div>

      <p className="text-gray-500 my-2 text-[12px]">{info.description}</p>

      <div className="md:flex justify-between items-center text-[10px] font-bold text-gray-500">
        <div className="flex justify-between">
          <span>#{info.id}</span>
          <span
            className={`ml-1 ${
              info.priority === "HIGH PRIORITY"
                ? "text-red-500"
                : info.priority === "MEDIUM PRIORITY"
                ? "text-yellow-500"
                : "text-green-600"
            }`}
          >
            {info.priority}
          </span>
        </div>
        <div className="flex justify-between">
          <span>{info.customer}</span>
          <span className="ml-2 flex items-center">
            <img src={Calendar} className="h-3 w-3 mr-1" alt="date" />
            {info.createdAt}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
