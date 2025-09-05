import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import { createOrder } from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, getCart, getTotalPrice } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import store from "../../store";
import { formatCurrency } from "../../utils/helpers";
import { useState } from "react";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str
  );

function CreateOrder() {
  const dispatch = useDispatch();
  const [withPriority, setWithPriority] = useState(false);
  const { state } = useNavigation();
  const formError = useActionData();
  const {
    userName,
    status: addressStatus,
    position,
    address,
    error: addError,
  } = useSelector((state) => state.user);
  const isAddressLoading = addressStatus === "loading";
  const cart = useSelector(getCart);
  const totalCartPrice = useSelector(getTotalPrice);
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;
  if (!cart.length) return <EmptyCart />;

  return (
    <div className="py-6 px-4">
      <h2 className="font-semibold text-xl mb-8">Ready to order? Let's go!</h2>

      <Form method="POST">
        <div
          className="mb-5 flex  flex-col gap-2 
        sm:flex-row sm:items-center "
        >
          <label className="sm:basis-40">First Name</label>
          <input
            className="input grow"
            type="text"
            name="customer"
            required
            defaultValue={userName}
          />
        </div>

        <div
          className="mb-5 flex  flex-col gap-2 
        sm:flex-row sm:items-center "
        >
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input className="input w-full" type="tel" name="phone" required />
            {formError?.phone && (
              <p
                className=" p-2 text-sm mt-2 bg-red-100 text-red-700
              rounded-md "
              >
                {formError.phone}
              </p>
            )}
          </div>
        </div>

        <div
          className="mb-5 flex  flex-col gap-2 
        sm:flex-row sm:items-center  "
        >
          <label className="sm:basis-40">Address</label>
          <div className="grow">
            <div className="relative">
              <input
                disabled={isAddressLoading}
                className="input w-full"
                type="text"
                name="address"
                defaultValue={address}
                required
              />
              {!position.latitude && !position.longitude && (
                <span className="absolute bottom-[1px] right-[2px] sm:right-[2px] md:bottom-[3px]">
                  <Button
                    disabled={isAddressLoading}
                    type="small"
                    onClick={(e) => {
                      e.preventDefault();
                      dispatch(fetchAddress());
                    }}
                  >
                    get pos
                  </Button>
                </span>
              )}
            </div>
            {addressStatus === "error" && (
              <p
                className=" p-2 text-sm mt-2 bg-red-100 text-red-700
              rounded-md "
              >
                {addError}
              </p>
            )}
          </div>
        </div>

        <div className="mb-12 flex items-center gap-5  ">
          <input
            className="accent-yellow-400 w-6 h-6 focus:outline-none
             focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label className="font-medium" htmlFor="priority">
            Want to yo give your order priority?
          </label>
        </div>

        <div>
          {/* hidden inputs */}
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={
              position.latitude && position.longitude
                ? `${position.latitude},${position.longitude}`
                : ""
            }
          />

          <Button
            type="primary"
            disabled={state === "submitting" || isAddressLoading}
          >
            {state === "submitting"
              ? "placing order..."
              : `Order now from ${formatCurrency(totalPrice)}`}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export async function action({ request }) {
  const resForm = await request.formData();
  const data = Object.fromEntries(resForm);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  };

  const errors = {};

  if (!isValidPhone(order.phone))
    errors.phone = "give us the correct number please";

  if (Object.keys(errors).length > 0) return errors;

  const newOrder = await createOrder(order);
  store.dispatch(clearCart());
  return redirect(`/order/${newOrder.id}`);
}

export default CreateOrder;
