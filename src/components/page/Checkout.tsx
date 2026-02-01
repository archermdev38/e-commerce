import  useCart  from '../../hooks/useCart'
import { useNavigate } from 'react-router-dom'

const Checkout = () => {
    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();

    if(cart.length === 0){
        return (
            <div>
                <p>Empty cart</p>
                <button onClick={() => navigate('/')}>Go to Products</button>
            </div> 
        )

    }
    const handlePurchase = () =>{
        alert('Successfully purchased!');
        clearCart();
        navigate('/');
    }
  return (
    <div>
        <h1>Checkout</h1>
        {
            cart.map(item => (
                <div key={item.product.id}>
                    <p>{item.product.name} X{item.quantity} - {item.product.price * item.quantity}</p>
                </div>
            ))
        }
        <hr />
        <p>Total a pagar: ${total}</p>
        <button onClick={handlePurchase}>Purchase</button>
    </div>
  )
}

export default Checkout