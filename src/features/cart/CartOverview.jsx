import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalPrice, getTotalQuantity } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";

function CartOverview() {
  const cartQuantity = useSelector(getTotalQuantity);
  const cartTotalPrice = useSelector(getTotalPrice);

  if (!cartQuantity) return null;

  return (
    <div
      className="bg-stone-800 text-sm md:text-base text-stone-200 p-4 sm:px-6 
    flex items-center justify-between"
    >
      <p className="text-stone-300 font-semibold uppercase space-x-4 sm:space-x-6">
        <span>{cartQuantity} pizzas</span>
        <span>{formatCurrency(cartTotalPrice)}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
