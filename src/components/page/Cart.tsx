import { useNavigate }from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa'

const Cart = () => {
    const { cart, total, increaseQuantity, decreaseQuantity, removeFromCart } = useCart();
    const navigate = useNavigate();

    if(cart.length === 0){
        return (
            <section>
                <h1>Your Cart is Empty</h1>
                <button onClick={() => navigate("/")}>Go to Products</button>
            </section>
        )
    
    }


  return (
    <section>
        <h1>Your Cart</h1>
        {
            cart && cart.map(item => (
                <div key={item.product.id}>
                    <p>{item.product.name}</p>
                    <p>${item.product.price}</p>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Subtotal:{item.product.price * item.quantity}</p>
                    <hr />
                    <div>
                        <button onClick={() => decreaseQuantity(item.product.id)}><FaMinus /></button>
                        <button onClick={() => increaseQuantity(item.product.id)}><FaPlus /></button>
                        <button onClick={() => removeFromCart(item.product.id)}><FaTrash /></button>
                    </div>
                </div>
            ))
            }
        <hr />
        <p><strong>Total:</strong> ${total}</p>
        <button onClick={() => navigate("/checkout")}>Checkout</button>
    </section>
  )
}

export default Cart