import { Navigate, Outlet } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProtectedCheckout = () => {

    const { cart } = useCart();

    if(cart.length === 0){
        return <Navigate to="/" replace />;
    }


  return (
    <Outlet />
  )
}

export default ProtectedCheckout