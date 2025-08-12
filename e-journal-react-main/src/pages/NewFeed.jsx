import React, { useEffect, useState } from "react";
import {
  Row,
  Col,
  Pagination,
  PaginationItem,
  PaginationLink,
  Container,
  Alert,
  Badge,
  Spinner,
} from "reactstrap";
import Post from "../components/Post";
import { loadAllPosts } from "../services/PostService";
import { toast } from "react-toastify";
import { getCurrentUserDetails, isLoggedIn } from "../auth";



function NewFeed() {
  const [postContent, setPostContent] = useState({
    content: [],
    totalPages: "",
    totalElements: "",
    pageSize: "",
    lastPage: false,
    pageNumber: "",
  });

  useEffect(() => {
    changePage(0);
  }, []);

  const changePage = (pageNumber = 0, pageSize = 5) => {
    if (pageNumber > postContent.pageNumber && postContent.lastPage) {
      return;
    }
    if (pageNumber < postContent.pageNumber && postContent.pageNumber == 0) {
      return;
    }
    loadAllPosts(pageNumber, pageSize)
      .then((data) => {
        setPostContent(data);
        // console.log(data);
        window.scroll(0, 0);
      })
      .catch((error) => {
        toast.error("Error in loading posts");
      });
  };

  return (
    <div className="container-fluid">
      <Row>
        <Col
          md={{
            size: 10,
            offset: 1,
          }}
        >
          {/* <h2>Total Blogs Available For you :  {postContent?.totalElements} </h2> */}

          {/* <Alert color="success mt-1">
            <h5 className="alert-heading">
              Hi {getCurrentUserDetails().name} , {postContent?.totalElements}{" "}
              Blogs specially for you !
            </h5>
          </Alert> */}

          <Hometrial/>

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

          <br />
          <Badge color="primary mt-2">New </Badge>

          {postContent.content.map((post) => (
            <Post post={post} key={post.postId} />
          ))}

          <Container className="mt-3">
            <Pagination size="sm">
              <PaginationItem
                onClick={() => changePage(postContent.pageNumber - 1)}
                disabled={postContent.pageNumber == 0}
              >
                <PaginationLink previous>Previous</PaginationLink>
              </PaginationItem>

              {[...Array(postContent.totalPages)].map((item, index) => (
                <PaginationItem
                  onClick={() => changePage(index)}
                  active={index == postContent.pageNumber}
                  key={index}
                >
                  <PaginationLink>{index + 1}</PaginationLink>
                </PaginationItem>
              ))}

              <PaginationItem
                onClick={() => changePage(postContent.pageNumber + 1)}
                disabled={postContent.lastPage}
              >
                <PaginationLink next>Next</PaginationLink>
              </PaginationItem>
            </Pagination>
          </Container>
        </Col>
      </Row>
      
    </div>
  );
}

export default NewFeed;

const Hometrial=()=>{
  if(isLoggedIn()){
      return (
          <Alert color="success mt-1">
          <h6 className="alert-heading">
            Hi {getCurrentUserDetails().name} , Welcome to sush-Journal, start exploring !
          </h6>
        </Alert>
      )
  }
  else{
    return (
      <Alert color="success mt-1">
      <h5 className="alert-heading">
        Hi Guest, Welcome to sush-Journal, start exploring !
      </h5>
    </Alert>
  )
  }
}
