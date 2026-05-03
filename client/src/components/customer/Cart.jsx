import { useDispatch, useSelector } from "react-redux";
import { increment,decrement } from "../../features/cartSlice";


export default function Cart() {
  const dispatch = useDispatch()
 const items = useSelector(state => state.cart.items)

 const total = items.reduce((sum,item)=> sum + item.price * item.quantity ,0)

  return (
    <div className="divcls2">
      <h4>Cart</h4>
       {
        items.map((item,idx)=>{
          return(<div>
            <span>{item.name} - {item.quantity} x {item.price}={item.quantity*item.price}</span>
            <button 
            className='btn btn-primary m-4'
            onClick = {()=> dispatch(increment(item.id))}
            >+</button>
            <button className='btn btn-primary m-4'
             onClick={()=>dispatch(decrement(item.id))}
            >-</button>
          </div>)
        })
        
       }
       <p>Total cost: {total}</p>
    </div>
  );
}