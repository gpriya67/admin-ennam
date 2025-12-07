 import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";
import Dashboard from "./pages/Dashboard";
import Catelogue from "./pages/Catelogue";
import Orders from "./pages/Orders";
import Banners from "./pages/Banners";
import Settings from "./pages/Settings";
import About from "./pages/About";
import { Toaster } from "react-hot-toast";
import ProductDetail from "./component/ProductDetail";
import AddProduct from "./component/AddProduct";
import AddOrder from "./component/AddOrder";
import Offers from "./pages/Offers";
import AddOffer from "./component/AddOffer";
import AddGift from "./component/AddGift";
import ProductAvaliable from "./component/productAvaliable";
import Product from "./pages/Product";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
          
            <Route index element={<Dashboard />} />

           
            <Route path="/catelogue" element={<Catelogue />} />
        <Route path="/product" element={<Product />}/>
        <Route path='/productAvaliable' element={<ProductAvaliable />}/>

          
           <Route path='/productDetail' element={<ProductDetail />}/> 
            <Route path="orders" element={<Orders />} />
           <Route path="/orders/addOrder" element={<AddOrder />}/>
            <Route path='offers' element={<Offers />}/>
           <Route path='/offers/addOffers' element={<AddOffer />}/>
           <Route path='/offers/addGift' element={<AddGift />}/>
            <Route path="banners" element={<Banners />} />
            <Route path="settings" element={<Settings />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>

     
      <Toaster
        position="top-right"
        containerStyle={{ top: 10 }}
        toastOptions={{
          style: {
            background: "#575555",
            color: "white",
          },
        }}
      />
    </div>
  );
}

export default App;
 


