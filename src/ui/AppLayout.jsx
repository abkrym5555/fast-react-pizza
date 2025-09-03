import { Outlet, useNavigation } from "react-router-dom";
import CartOverview from "../features/cart/CartOverview";
import Header from "./Header";
import Loader from "./Loader";
import { useSelector } from "react-redux";

function AppLayout() {
  const { state } = useNavigation();

  return (
    <div className="grid grid-rows-[auto_1fr_auto] h-screen ">
      {state === "loading" && <Loader />}
      <Header />

      <div className="overflow-scroll">
        <main className=" max-w-3xl  mx-auto">
          <Outlet />
        </main>
      </div>
      <CartOverview />
    </div>
  );
}

export default AppLayout;
