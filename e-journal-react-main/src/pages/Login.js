import Base from "../components/Base.js";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { login } from "../services/UserService";
import { doLogin } from "../auth";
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
} from "reactstrap";

import background from "../components/images/back.jpg";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [loginDetails, setLoginDetails] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e, property) => {
    setLoginDetails({ ...loginDetails, [property]: e.target.value });
  };

  const resetLoginForm = () => {
    setLoginDetails({
      username: "",
      password: "",
    });
  };

  const submitForm = (e) => {
    e.preventDefault();
    console.log(loginDetails);

    if (
      loginDetails.username.trim() === "" ||
      loginDetails.password.trim() === ""
    ) {
      toast.error("username/password is required !");
      return;
    }

    //submit data to server and generate token
    login(loginDetails)
      .then((data) => {
        //save data to local storage
        doLogin(data, () => {
          // console.log("login detail is saved to local storage")

          //redirect to user dashboard

          navigate("/user/profile");
        });

        // console.log(data);
        toast.success("logged in successfully", {
          position: toast.POSITION.BOTTOM_CENTER,
        });
        // console.log("success")
        // toast.success("Success: Logged in with username "+resp.username);

        setLoginDetails({
          username: "",
          password: "",
        });
      })
      .catch((error) => {
        console.log(error);
        if (error.response.status === 400 || error.response.status === 404) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Error: Check log for details !");
        }
      });
  };

  return (
    <div
      style={{
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        width: "100vw",
        height: "100vh",
      }}
    >
      <Base>
        <Container>
          <Row className="mt-4">
            <Col sm={{ size: 6, offset: 3 }}>
              <Card color="dark">
                <CardHeader>
                  <h2
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      color: "white",
                    }}
                  >
                    {" "}
                    Login Here{" "}
                  </h2>
                </CardHeader>
                {/* <img alt="Card image" src="https://picsum.photos/150/70" /> */}
                <CardBody>
                  <Form onSubmit={submitForm}>
                    <FormGroup>
                      <Label for="email" style={{ color: "white" }}>
                        Email
                      </Label>
                      <Input
                        type="email"
                        placeholder="Type here"
                        id="email"
                        value={loginDetails.username}
                        onChange={(e) => handleChange(e, "username")}
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label for="password" style={{ color: "white" }}>
                        Password
                      </Label>
                      <Input
                        type="password"
                        placeholder="Type here"
                        id="password"
                        value={loginDetails.password}
                        onChange={(e) => handleChange(e, "password")}
                      />
                    </FormGroup>

                    <Container className="text-center">
                      <Button color="success">Login</Button>
                      <Button
                        color="warning"
                        className="ms-2"
                        type="reset"
                        onClick={resetLoginForm}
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

export default Login;
