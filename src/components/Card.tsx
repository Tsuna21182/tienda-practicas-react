import { formatCurrency } from "../helpers";
import type { Cart } from "../store/useCartProducts";
import type { Products } from "../store/useFetchProducts";
import Btn from "./Btn";
import StarRating from "./StarRating";

type CardProps = {
  product: Products;
  addToCart: (product: Cart) => void;
};

function Card({ product, addToCart }: CardProps) {
  return (
    <div className="flex flex-col items-center justify-center max-w-sm p-5 space-y-5 bg-white rounded-lg shadow-xl">
      <div className="flex justify-between">
        <h3 className="text-lg font-semibold">{product.title}</h3>
      </div>
      <div className="w-40 h-40">
        <img
          src={product.image}
          alt={`Imagen Producto ${product.title}`}
          className="object-contain w-full h-full"
        />
      </div>
      <p className="text-sm">{product.description}</p>
      <p className="font-bold">{formatCurrency(product.price)}</p>
      <div className="flex items-center gap-4">
        <p className="font-bold">
          Cantidad: <span className="font-normal">{product.rating.count}</span>
        </p>
        <StarRating rating={product.rating.rate} />
      </div>
      <Btn
        className={
          "bg-teal-400 hover:bg-teal-600 rounded-lg p-3 text-white font-bold text-lg"
        }
        name={"Agregar al Carrito"}
        onClick={() =>
          addToCart({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 0,
          })
        }
      />
    </div>
  );
}

export default Card;
