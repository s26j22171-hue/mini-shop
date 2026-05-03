import Login from "./Login";
import eshop from "./assets/eshop.jpg";
import { Container, Row, Col } from "reactstrap"; 

function Home() {
  return (
    <Container>
      <Row>
        <Col md={6}>
           <Login />
        </Col>
        <Col md={6}>
            <img src={eshop} className="img-fluid" alt="missing" />
        </Col>
      </Row>      
    </Container>
  );
}

export default Home;