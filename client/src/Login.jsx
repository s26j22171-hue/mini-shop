import {Form,Label,FormGroup,Input,Button,Container,Row,Col} from 'reactstrap'
import { useState } from 'react';
import Header from './components/layout/Header';
import {Link} from 'react-router-dom'
function Login({setUserRole}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error,setError] = useState("")
  
  const handleLogin =()=>{
   if(username ==="admin" && password ==="123")
       setUserRole("admin")
   else if(username ==="customer" && password ==="123")
       setUserRole("customer")
   else
       setError("Invalid username or password")
  }
  return (
    <Container className="mx-auto bg-white p-4 rounded shadow">
      <Row>
        <Col>
            <Header/>
        </Col>
        <Col>
        <div className='divcls2'>
        <h2>Login</h2>
        <Form>
          <FormGroup >
            <Label>User name</Label>
            <Input type="text" 
            onChange={e =>setUsername(e.target.value)}
            placeholder="Enter your email" />
          </FormGroup>

          <FormGroup>
            <Label>Password</Label>
            <Input type="password" 
            onChange={e =>setPassword(e.target.value)}
            placeholder="Enter your password" />
          </FormGroup>
          {error && <p className="text-danger">{error}</p>}
          <Button type="button" onClick={handleLogin} className="login-btn">
            Login
          </Button>
           <p>Not Registered? <Link to="/custReg">Create an account</Link> </p>
        </Form>
       </div>
      
      </Col>
      </Row>
    </Container>
  );
}

export default Login;
