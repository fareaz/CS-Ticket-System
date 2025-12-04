import React from "react";

const Resolved = ({ value }) => {
  const resolved = value.filter(item => item.status === "Resolved");

  return (
    <div className="text-black">
      <h3 className="font-bold mb-2">Resolved Task</h3>
      <div>
        {resolved.length === 0 ? (
          <p className="text-gray-500">No resolved tasks yet</p>
        ) : (
          resolved.map(info => (
            <div key={info.id} className="bg-[#E0E7FF] font-semibold rounded-sm p-1 mb-2">
              <p className="p-2 text-[10px] md:text-[12px] font-bold">{info.title}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Resolved;

