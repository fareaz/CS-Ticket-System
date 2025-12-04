import React from "react";
import Card from "./Card";

const Cards = ({ value, setValue }) => {
  const removeResolve = value.filter((item) => item.status !== "Resolved");

  return (
    <div className="col-span-7 lg:col-span-9 p-5">
      <h2 className="font-semibold text-2xl mb-2 text-black">
        Customer Tickets
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {
          removeResolve.map((info) => (
            <Card
              key={info.id}
              info={info}
              setValue={setValue}
            />
          ))
        }
      </div>
    </div>
  );
};

export default Cards;
