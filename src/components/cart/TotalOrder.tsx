import { formatCurrency } from "../../helpers";

type TotalOrderProps = {
  subTotal: () => number;
};

function TotalOrder({ subTotal }: TotalOrderProps) {
  return (
    <div className="p-5 bg-white rounded-lg shadow-xl">
      <p className="text-2xl font-bold">
        Total:{" "}
        <span className="font-semibold">{formatCurrency(subTotal())}</span>
      </p>
    </div>
  );
}

export default TotalOrder;
