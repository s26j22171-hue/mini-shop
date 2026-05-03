import {Routes, Route,Link } from 'react-router-dom';
import ProductListAdmin from './components/admin/ProductListAdmin';
import ProductListCustomer from './components/customer/ProductListCustomer';
import ProductRegister from './components/admin/ProductRegister';
import ProductEdit from './components/admin/ProductEdit';
import Cart from "./components/customer/Cart"
import {Container,Row,Col} from 'reactstrap'
import Header from './components/layout/Header'
import CustomerRegister from "./components/customer/CustomerRegister"
import Login from './Login'
import { useState } from 'react';

function App() {
  const[userRole,setUserRole] = useState("")
 
  function handleLogout(){
    setUserRole("")
  }

  if(!userRole)
    return (
    <Routes>
      <Route path="/" element={<Login setUserRole={setUserRole} />} />
      <Route path="/custReg" element={<CustomerRegister />} />
    </Routes>
  )
  else
  return (
     <Container className="mx-auto bg-white p-4 rounded shadow">
       
      <Row>
        <Col>
            <Header/>
        </Col>
     </Row> 
     <Row>
         <Col>
              {/* Customer Links */}
              {
                userRole ==="customer" && (
                  <div>
                      <nav className="nav fs-5 justify-content-center">      
                        <Link to="/clist"  className="nav-item nav-link">Product List</Link>
                        <Link to="/cart"   className="nav-item nav-link">Cart</Link>
                        <Link to="/logout" className="nav-item nav-link" onClick={handleLogout}>Logout</Link>
                     </nav>
                     <div >
                       <h6>Customer Dashboard.</h6>
                     </div>
                   </div>
                  
                   
                )
              }
              {/* Admin Links */}
              {
                userRole ==="admin" && (
                <nav className="nav fs-5 justify-content-center">
                      <Link to="/list" className="nav-item nav-link">Product List</Link>
                      <Link to="/register" className="nav-item nav-link">Register Product</Link>
                      <Link to="/logout" className="nav-item nav-link" onClick={handleLogout}>Logout</Link>
                </nav>
                )
              }
     
         </Col>
       </Row>
       <Row className="divcls3">
         <Col>
           <Routes>
           
            
            
              {/* Customer Routes */}
              {
                userRole ==="customer" && (
                  <>
                    <Route path="/clist" element={<ProductListCustomer />} />
                    <Route path="/cart" element={<Cart />} />
                  </>
                )
              }
              {/* Admin Routes */}
              {
                userRole ==="admin" && (
                  <>
                     <Route path="/register" element={<ProductRegister />} />
                     <Route path="/edit" element={<ProductEdit />} />
                     <Route path="/list" element={<ProductListAdmin />} />
                  </>
                )
              }
          </Routes>
         </Col>
       </Row>
    </Container>
  );
}
export default App;