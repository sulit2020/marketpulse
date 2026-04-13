import { Route, Routes } from "react-router-dom";
import "./App.css";
import DashboardHome from "./features/dashboard/DashboardHome";
import Orders from "./features/dashboard/Orders";
import Products from "./features/dashboard/Products";
import Customers from "./features/dashboard/Customers";
import Analytics from "./features/dashboard/Analytics";
import DashboardLayout from "./features/dashboard/DashboardLayout";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/products" element={<Products />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<div>Page not Found</div>} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
