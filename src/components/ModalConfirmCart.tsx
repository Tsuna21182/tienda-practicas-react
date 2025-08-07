import Swal from "sweetalert2";
import { useCartProducts } from "../store/useCartProducts";
import { formatCurrency } from "../helpers";
import Btn from "./Btn";

function ModalConfirmCart() {
  const { cart, clearCart, total } = useCartProducts();

  const handleConfirmPurchase = () => {
    if (cart.length === 0) {
      Swal.fire({
        icon: "info",
        title: "Carrito vacío",
        text: "Agrega productos antes de comprar",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    const cartHTML = cart
      .map(
        (item) => `
          <div style="display: flex; align-items: center; gap: 40px; margin-bottom: 30px;">
            <img src="${item.image}" alt="${
          item.title
        }" width="40" height="40" />
            <div >
              <p style="margin: 0;"><strong>${item.title}</strong></p>

              <div style='display: flex; justify-content: space-between; margin-top: 10px'>
                <p style="margin: 0; font-weight: 700;">${formatCurrency(
                  item.price
                )}</p>
                <p style='font-weight: 700;'>Cantidad: ${item.quantity}</p>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    Swal.fire({
      title: "Tu Carrito 🛒",
      html: `
        ${cartHTML}
        <hr />
        <p style="text-align: right; font-size: 18px; font-weight: bold;">
          Total: ${formatCurrency(total())}
        </p>
      `,
      confirmButtonText: "Finalizar Compra",
      showCancelButton: true,
      cancelButtonText: "Cancelar",
      width: 600,
      showClass: {
        popup: `
          animate__animated
          animate__fadeInUp
          animate__faster
        `,
      },
      hideClass: {
        popup: `
          animate__animated
          animate__fadeOutDown
          animate__faster
        `,
      },
    }).then((result) => {
      if (result.isConfirmed) {
        clearCart();
        Swal.fire({
          icon: "success",
          title: "¡Compra realizada!",
          text: "Gracias por tu compra 😄",
          showConfirmButton: false,
          timer: 2000,
        });
      }
    });
  };

  return (
    <>
      <Btn
        name={"Confirmar Compra"}
        className={
          "bg-orange-300 hover:bg-orange-500 hover:text-white font-bold rounded-lg p-3 text-xl"
        }
        onClick={handleConfirmPurchase}
      />
    </>
  );
}

export default ModalConfirmCart;
