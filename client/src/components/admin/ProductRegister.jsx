import { useState } from "react";
import { Container,Row,Col } from "reactstrap";
import ProductListAdmin from './ProductListAdmin'
import {addProduct} from'../../features/productSlice'
import {useDispatch} from 'react-redux'
export default function ProductRegister() {
  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [description, setDesc] = useState("")
  const [price, setPrice] = useState(0)
  const [stock, setStock] = useState(0)
  const dispatch = useDispatch()

  const addHandler = (e) => {
    e.preventDefault();
    if(id && name && description && price && stock)
      dispatch(addProduct({id,name,description,price,stock}))
      };

  return (
    <Container>
      <Row>
        <Col>
            <div className='divcls2'>
              <form >
                <h4>Add Product</h4>
                <input
                  className="form-control mb-2"
                  placeholder="Product Id"
                  onChange={(e) =>setId(e.target.value)}
                />
                <input
                  className="form-control mb-2"
                  placeholder="Product Name"
                  onChange={(e) =>setName(e.target.value)}
                />
                <input
                  className="form-control mb-2"
                  placeholder="Description"
                  onChange={(e) =>setDesc(e.target.value)}
                />
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Price"
                  onChange={(e) =>setPrice(e.target.value)}
                />

                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Stock"
                  onChange={(e) =>setStock(e.target.value)}
                />
                <button type='button' onClick={addHandler} className="btn btn-primary">Add</button>
                </form>
            </div>
        </Col>
        <Col>
          <ProductListAdmin/>
        </Col>
      </Row>
      

    </Container>
   

  );
}