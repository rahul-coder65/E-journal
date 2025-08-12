import { useEffect, useState } from "react";
import {signUp} from '../services/UserService';
import {toast} from 'react-toastify';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Row,
  Col,
  Container,
  Form,
  FormGroup,
  Input,
  Label,
  FormFeedback,
} from "reactstrap";

import Base from "../components/Base.js";

import background from '../components/images/back.jpg';
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate(); 

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    about: "",
  });

  const [error, setError] = useState({
    errors: {},
    isError: false,
  });

  //wheneve data will change, it will display it 

  // useEffect(() => {
  //   console.log(data);
  // }, [data]);

  //handle change
  const handleChange = (e, property) => {
    // console.log("name changed");
    // console.log(e.target.value);
    setData({ ...data, [property]: e.target.value });
  };

  //resetting form
  const resetData = () => {
    setData({
      name: "",
      email: "",
      password: "",
      about: "",
    });
  };

  //submit form

  const submitForm=(e)=>{
    e.preventDefault()

    // if(error.isError){
    //   toast.error("Data is invalid, correct it !")
    //   setError({...error, isError:false})
    //   return;
    // }

    // console.log(data);

    //data validate

    //call server api for sending data
    signUp(data).then((resp)=>{
      // console.log(resp);
      // console.log("success")
      toast.success("Success: User with id "+resp.id+" registered !");

      setData({
        name: "",
        email: "",
        password: "",
        about: "",
      });

      navigate("/login")


    }).catch((error)=>{
      console.log(error)
      toast.error("Error: Check log for details !");
      // console.log("error log")

      setError({
        errors:error,
        isError:true
      })

    })
  }

  return (
    <div
    
    >
      <Base>
        <Container>
          {/* <h1 style={{border:'1px solid red'}}>sushrut</h1> */}

          <Row className="mt-2">
            {/* {JSON.stringify(data)} */}
            <Col sm={{ size: 6, offset: 3 }}>
              <Card color="dark">
                <CardHeader>
                  <h2
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      color:"white"
                    }}
                  >
                    {" "}
                    Register Here{" "}
                  </h2>
                </CardHeader>
                {/* <img alt="Card image" src="https://picsum.photos/180/50" /> */}
                <CardBody>
                  <Form onSubmit={submitForm}>
                    <FormGroup>
                      <Label for="name" style={{color: 'white'}}>Name</Label>
                      <Input
                        type="text"
                        placeholder="Type here"
                        id="name"
                        onChange={(e) => handleChange(e, "name")}
                        value={data.name}
                        invalid= {error.errors?.response?.data?.name ? true : false }

                      />

                    <FormFeedback>
                      {error.errors?.response?.data?.name}
                    </FormFeedback>

                      </FormGroup>


                      <FormGroup>
                      <Label for="email" style={{color: 'white'}}>Email</Label>
                      <Input
                        type="email"
                        placeholder="Type here"
                        id="email"
                        onChange={(e) => handleChange(e, "email")}
                        value={data.email}
                      />
                       </FormGroup>t

                       <FormGroup>

                      <Label for="password" style={{color: 'white'}}>Password</Label>
                      <Input
                        type="password"
                        placeholder="Type here"
                        id="password"
                        onChange={(e) => handleChange(e, "password")}
                        value={data.password}
                      />
                    </FormGroup>
                    <FormGroup>
                      <Label for="exampleText" style={{color: 'white'}}>About You</Label>
                      <Input
                        id="about"
                        type="textarea"
                        placeholder="Type here"
                        onChange={(e) => handleChange(e, "about")}
                        value={data.about}
                        style={{ height: "160px" }}
                      />
                    </FormGroup>

                    <Container className="text-center">
                      <Button color="success">Submit</Button>
                      <Button
                        onClick={resetData}
                        color="warning"
                        className="ms-2"
                        type="reset"
                      >
                        Reset
                      </Button>
                    </Container>
                  </Form>
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </Base>
    </div>
  );
};

export default Signup;
