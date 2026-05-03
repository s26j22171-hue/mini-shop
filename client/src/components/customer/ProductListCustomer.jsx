
import { useDispatch, useSelector } from 'react-redux';
import {Col,Row,Card,Container} from 'reactstrap'
import { addToCart } from '../../features/cartSlice';

export default function ProductListCustomer() {
  const items = useSelector(state => state.products.items)
  const dispatch = useDispatch()
  function itemHandler(item){
    dispatch(addToCart(item))
  }
  return (
    <Container>
      <Row>
       {
        items.map((item,idx)=>{
          return(
            <Col md={3} key={idx}>
              <Card className='m-2'>
                <h5>{item.name}</h5>
                <p>{item.price}</p>
                <p>{item.stock}</p>
                <button type='button' onClick={()=>itemHandler(item)} className='btn btn-gray' >
                  Add to Cart
                </button>
              </Card>
            </Col>
          )
        })
       }

      </Row>
    </Container>
  );
}