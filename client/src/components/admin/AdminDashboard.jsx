
import { Container, Row, Col } from "reactstrap"; 
import ProductListAdmin from './ProductListAdmin'
import { Link } from "react-router-dom";

function AdminDashBoard() {
  return (
    <Container>
     <Row>
          <Col>
             <nav className="nav fs-5 justify-content-center">
               <Link to="/list" className="nav-item nav-link">
                    Product List
                </Link>
                 <Link to="/register" className="nav-item nav-link">
                    Register Product
                </Link>
                  <Link to="/" className="nav-item nav-link">
                    Logout
                </Link>
            </nav>
          </Col>
       </Row>
       <Row className="justify-content-center">
        <Col>
            <h3>Admin Dashboard</h3>
        </Col>
     </Row> 
      <Row>
        <Col>
          <ProductListAdmin/>
        </Col>
      </Row>      
    </Container>
  );
}

export default AdminDashBoard;