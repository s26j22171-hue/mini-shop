
import { useState } from "react";
import axios from 'axios'
import { Container,Row,Col } from "reactstrap";
import Header from '../layout/Header';
function CustomerRegister(){
//state variables

const[userName, setName] = useState(null)
const[email, setEmail] = useState(null)
const[phoneno, setPhoneno] = useState(null)
const[password, setPassword] = useState("")

const[msg,setMsg] = useState("")
//Function to raise a http request to register a customer
const registerCustomer = async()=>{

    try{
      const res = await  axios.post("http://localhost:3001/api/user/register",
        {userName,email,phoneno,password})
      setMsg(res.data.message)
      console.log(res.data.user)
    }
    catch(error){
        setMsg(error.response.data.message)
    }

}


return (
<Container className="mx-auto bg-white p-4 rounded shadow">
     <Row>
        <Col>
            <Header/>
        </Col>
        <Col>
          <div className='divcls2'>
            <h4>Customer Registration</h4>
              <table className="table table-striped">
                
                <tbody>
                <tr>
                    <td>Customer Name:</td>
                    <td><input type="text" onChange={e => setName(e.target.value)}className="form-control"  /></td>
                </tr>
                <tr>
                    <td>Email:</td>
                    <td><input type="email" onChange={e => setEmail(e.target.value)}  className="form-control" /></td>
                </tr>
                <tr>
                    <td>Phone Number:</td>
                    <td><input type="text" onChange={e => setPhoneno(e.target.value)} className="form-control"  /> </td>
                </tr>
                <tr>
                    <td>Password:</td>
                    <td><input type="password" onChange={e => setPassword(e.target.value)} className="form-control"  /></td>
                </tr>
                <tr>
                    <td colSpan="2">
                        <button onClick={registerCustomer} className="btn btn-info" > Register</button>
                    </td>
                </tr>
                <tr>
                    <td colSpan="2">{msg}</td>
                </tr>        
                </tbody>
            </table>
          </div>          
        </Col>
    </Row>
   </Container>
);
};
export default CustomerRegister;



