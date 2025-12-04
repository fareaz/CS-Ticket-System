import React from "react";
import Task from "./Task";
import Resolved from "./Resolved";

const Aside = ({ value, setValue }) => {
  return (
    <div className="col-span-5 lg:col-span-3 p-5">
      <Task value={value} setValue={setValue} />
      <Resolved value={value} />
    </div>
  );
};

export default Aside;
