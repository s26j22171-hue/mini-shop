
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {updateProduct} from "../../features/productSlice"
export default function ProductEdit() {
   const {state} = useLocation()
   const dispatch = useDispatch()
   const navigate = useNavigate()
   
   const [id, setId] = useState(state.item.id)
   const [name, setName] = useState(state.item.name)
   const [description,setDesc] = useState(state.item.description)
   const [price, setPrice] = useState(state.item.price)
   const [stock, setStock] = useState(state.item.stock)
 
   function updateHandler() {
       if (id && name && description && stock && price)
         dispatch(updateProduct({ id, name, description,price,stock }));
        navigate("/list")
  }
  return (
    <div className="divcls2">
      <h4>Edit Product</h4>

      <form>
          <input
          className="form-control mb-2"
          value={id}
          onChange={(e) =>setId(e.target.value)}
        />
        <input
          className="form-control mb-2"
          value={name}
          onChange={(e) =>setName(e.target.value)}
        />
         <input
          className="form-control mb-2"
          value={description}
          onChange={(e) =>setDesc(e.target.value)}
        />
        <input
          type="number"
          className="form-control mb-2"
          value={price}
          onChange={(e) =>setPrice(e.target.value)}
        />

        <input
          type="number"
          className="form-control mb-2"
          value={stock}
          onChange={(e) =>setStock(e.target.value)}
        />

        <button type='button' className="btn" onClick={updateHandler} >Update</button>
      </form>
    </div>
  );
}