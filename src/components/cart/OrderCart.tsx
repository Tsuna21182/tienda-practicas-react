import type { Cart } from "../../store/useCartProducts";
import Btn from "../Btn";

type OrderCartProps = {
  cart: Cart[];
  removeFromCart: (id: Cart["id"]) => void;
};

function OrderCart({ cart, removeFromCart }: OrderCartProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-2 ">
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between gap-5 p-4 text-center bg-white rounded shadow-xl"
        >
          <img
            src={item.image}
            alt={`Imagen ${item.title}`}
            className="object-contain w-24 h-24"
          />
          <div className="flex flex-col items-center gap-5">
            <h3 className="mt-2 text-sm font-bold">{item.title}</h3>
            <div className="flex items-center justify-center gap-5">
              <p className="text-lg font-black text-gray-700">${item.price}</p>
              <p className="font-bold">
                Cantidad: <span className="font-normal">{item.quantity}</span>
              </p>
            </div>
          </div>
          <Btn
            name={"X"}
            className={
              "bg-red-400 hover:bg-red-600 h-8 w-8 rounded-full text-white font-bold text-xl"
            }
            onClick={() => removeFromCart(item.id)}
          />
        </div>
      ))}
    </div>
  );
}

export default OrderCart;
