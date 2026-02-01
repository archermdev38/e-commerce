import { NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
    const { cart } = useCart();

  return (
    <nav>
        <h2>MyShop</h2>
        <ul>
            <li><NavLink to="/">Prouduct</NavLink></li>
            <li><NavLink to="/cart">My Cart</NavLink></li>
            {cart.length > 0 &&<li><NavLink to="checkout">Checkout</NavLink></li>}
        </ul>
    </nav>
  )
}

export default Navbar