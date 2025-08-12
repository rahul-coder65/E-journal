import React from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  CardBody,
  CardText,
  CardImg,
  CardGroup,
} from "reactstrap";
import pic from "../components/images/haha.jpg";
import { BASE_URL } from "../services/Helper";

function Post({
  post = {
    title: "This is default post title",
    content: "This is default post content",
  },
}) {
  return (
    <Card className="border-0 shadow-sm mt-1" color="success" inverse>
      {/* <img alt="Sample" src={pic} width="906" height="300" /> */}

      {/* <img alt="Sample" src={pic} width="100%"/> */}

      <CardImg
        alt="Card image cap"
        src={BASE_URL + "/api/post/image/" + post.imageName}
        // src={pic}
        style={{
          height: 270,
        }}
        top
        width="100%"
      />

      <CardBody>
        <h1>{post.title}</h1>
        <CardText
          dangerouslySetInnerHTML={{
            __html: post.content.substring(0, 100) + "....",
          }}
        ></CardText>

        <div>
          <Link
            className="btn btn-warning border-0"
            to={"/posts/" + post.postId}
          >
            Read More
          </Link>
        </div>
      </CardBody>
    </Card>
  );
}

export default Post;
