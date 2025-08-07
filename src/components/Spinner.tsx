import { RiseLoader } from "react-spinners";

function Spinner() {
  return (
    <div className="flex justify-center items-center h-full min-h-[200px]">
      <RiseLoader color="#000" size={30} />
    </div>
  );
}

export default Spinner;
