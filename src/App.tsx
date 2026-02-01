import { Route, Routes } from "react-router-dom"
import ProductList from "./features/products/ProductList"
import MainLayout from "./components/layout/MainLayout"
import Cart from "./components/page/Cart"
import Checkout from "./components/page/Checkout"
import ProtectedCheckout from "./components/protected/ProtectedCheckout"


function App() {
  

  return (
      <Routes >
        <Route element={<MainLayout/>}>
          <Route path="/" element={<ProductList/>}/>
          <Route path="/cart" element={<Cart />} />
          <Route element={<ProtectedCheckout/>}>
            <Route path="/checkout" element={<Checkout/>}/>
          </Route>
        </Route>
      </Routes>
  )
}

export default App
