import { useContext } from "react";
import CartContext from "./cartContext";

// Access cart state; throws early when the provider is missing.
export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCartContext must be used inside CartProvider");
  return context;
};
