import React from "react";
import { Link } from "react-router-dom";
import { Card, CardBody, CardHeader, CardText, CardTitle, Container, Spinner, UncontrolledCarousel } from "reactstrap";
import { getCurrentUserDetails } from "../auth";
import Base from "../components/Base";

const ProfileInfo = () => {
  return (
    <Base>
      <Container className="text-center mt-2">
      <>
            <Spinner color="primary" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="secondary" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="success" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="danger" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="warning" type="grow" size="sm">
              Loading...
            </Spinner>
            <Spinner color="info" type="grow" size="sm">
              Loading...
            </Spinner>
            
          </>
          <br/>
        <h2>Hi, {getCurrentUserDetails().name}</h2>
        <p>
          Your profile details are as following : <br />
          <b>Email Id </b>- {getCurrentUserDetails().email} <br />
          <b>About Me </b>- {getCurrentUserDetails().about} <br />
      
        </p>

        <Link className="btn btn-primary border-0 " to="/">View Posts</Link>
      
        <Link className="btn btn-primary border-0 ms-2" to="/user/dashboard">Create Post</Link>
        


        <UncontrolledCarousel className="mt-2"
          items={[
            {
              //   altText: "Slide 1",
              //   caption: "Slide 1",
              key: 1,
              src: "https://picsum.photos/id/678/1200/600",
            },
            {
              //   altText: "Slide 2",
              //   caption: "Slide 2",
              key: 2,
              src: "https://picsum.photos/id/456/1200/600",
            },
            {
              //   altText: "Slide 3",
              //   caption: "Slide 3",
              key: 3,
              src: "https://picsum.photos/id/124/1200/600",
            },
          ]}
        />
      </Container>
    </Base>
  );
};

export default ProfileInfo;
