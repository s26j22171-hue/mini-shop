import { useSelector,useDispatch } from "react-redux";
import {deleteProduct} from '../../features/productSlice'
import { Link } from "react-router-dom";

export default function ProductListAdmin() {
  const items = useSelector(state => state.products.items);
  const dispatch = useDispatch()
  const deleteHandler =(id)=>{
    dispatch(deleteProduct(id))
  }


  return (
    <div>
      <h4>Product List</h4>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th></th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>{item.stock}</td>

              <td>
                <button type="button" onClick={() => deleteHandler(item.id)} className='btn'>
                  Delete
                </button>
              </td>
              <td>
                <Link to="/edit" state={{item:item}}  className='btn'> 
                     Update 
               </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}