import React from "react";

const Count = ({ value }) => {
  const inProgress = value.filter((element) => element.status == "In-Progress");
  const resolve = value.filter((element) => element.status == "Resolved");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] justify-center items-center bg-gray-100 p-5 ">
      <div className=" card-bg1 rounded-md p-7 text-white h-[250px] flex flex-col items-center justify-center ">
        <span className="text-xl font-semibold">In-Progress</span>
        <span className="text-2xl">{inProgress.length}</span>
      </div>
      <div className=" card-bg2 rounded-md p-7 text-white h-[250px] flex flex-col items-center justify-center ">
        <span className="text-xl font-semibold">Resolved</span>
        <span className="text-2xl">{resolve.length}</span>
      </div>
    </div>
  );
};

export default Count;
