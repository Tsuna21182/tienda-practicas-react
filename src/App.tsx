import { useEffect } from "react";
import Btn from "./components/Btn";
import { useFetchProductos } from "./store/useFetchProducts";
import Swal from "sweetalert2";
import Spinner from "./components/Spinner";
import Card from "./components/Card";
import { useCartProducts } from "./store/useCartProducts";
import OrderCart from "./components/cart/OrderCart";
import TotalOrder from "./components/cart/TotalOrder";
import ModalConfirmCart from "./components/ModalConfirmCart";
import { FaStore } from "react-icons/fa";

function App() {
  const { products, isLoading, error, fetchProductsApi } = useFetchProductos(
    (state) => state
  );

  const { cart, addToCart, removeFromCart, clearCart, total } = useCartProducts(
    (state) => state
  );

  useEffect(() => {
    if (error) {
      Swal.fire({
        text: error,
        icon: "error",
        color: "#615fff",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  }, [error]);

  return (
    <>
      {products.length > 0 ? (
        <main>
          <h2 className="mt-10 text-4xl font-bold text-center">
            Productos Disponibles
          </h2>
          <section className="grid md:grid-cols-2">
            <section className="flex flex-col items-center justify-center p-5 mt-10">
              {products.length > 0 ? (
                <ul className="grid gap-5 md:grid-cols-2">
                  {products.map((product) => (
                    <Card
                      key={product.id}
                      product={product}
                      addToCart={addToCart}
                    />
                  ))}
                </ul>
              ) : (
                <p className="text-2xl font-bold text-center ">
                  Busca los productos disponibles
                </p>
              )}
            </section>
            <section className="flex flex-col p-5 mt-10 space-y-5">
              {cart.length > 0 ? (
                <>
                  <OrderCart cart={cart} removeFromCart={removeFromCart} />
                  <TotalOrder subTotal={total} />
                  <div className="flex justify-between">
                    <Btn
                      name={"Vaciar carrito"}
                      className={
                        "bg-gray-400 hover:bg-gray-700 font-bold rounded-lg p-3 hover:text-white text-xl"
                      }
                      onClick={clearCart}
                    />
                    <ModalConfirmCart />
                  </div>
                </>
              ) : (
                <p className="text-3xl font-bold text-center ">
                  Agrega Productos al Carrito
                </p>
              )}
            </section>
          </section>
        </main>
      ) : (
        <header className="flex flex-col items-center justify-center h-screen gap-5">
          <div className="flex items-center justify-center gap-5">
            <h1 className="text-2xl font-bold text-center">
              Una Tienda Humilde
            </h1>
            <FaStore size={80} />
          </div>
          <Btn
            onClick={fetchProductsApi}
            name={"Consultar"}
            className={
              "bg-sky-400 hover:bg-sky-600 rounded-lg p-3 font-bold text-lg text-white"
            }
          />
          {isLoading && <Spinner />}
        </header>
      )}
    </>
  );
}

export default App;
