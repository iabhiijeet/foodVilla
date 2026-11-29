import { useContext } from "react";
import { CartContext } from "./cartStore";

export const useCart = () => useContext(CartContext);
