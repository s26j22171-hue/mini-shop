
import { Container, Row, Col } from "reactstrap"; 
import ProductListCustomer from './ProductListCustomer'
import { Link } from "react-router-dom";
function CustomerDashboard() {
  return (
    <Container>

     <Row>
          <Col>
             <nav className="nav fs-5 justify-content-center">      
                <Link to="/clist" className="nav-item nav-link">
                    Product List
                </Link>
                <Link to="/cart" className="nav-item nav-link">
                   Cart
                </Link>
                 <Link to="/" className="nav-item nav-link">
                    Logout
                </Link>
              </nav>
          </Col>
       </Row>
       <Row>
        <Col>
            <h3>Customer Dashboard</h3>
        </Col>
     </Row> 
      <Row>
        <Col>
          <ProductListCustomer/>
        </Col>
      </Row>      
    </Container>
  );
}

export default CustomerDashboard;