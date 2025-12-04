import Aside from "./Asides";
import Cards from "./Carts";

const Main = ({ value, setValue }) => {
  return (
    <div className="grid grid-cols-12 bg-gray-100">
      <Cards value={value} setValue={setValue}></Cards>

      <Aside value={value} setValue={setValue}></Aside>
    </div>
  );
};

export default Main;
