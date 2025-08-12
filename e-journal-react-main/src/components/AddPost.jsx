import React, { useEffect, useRef, useState } from "react";
import JoditEditor from "jodit-react";
import {toast} from 'react-toastify'
import {createPost as doCreatePost} from '../services/PostService';
import {
  Button,
  Card,
  CardBody,
  Container,
  Form,
  Input,
  Label,
} from "reactstrap";
import loadAllCategories from "../services/CategoryService";
import { getCurrentUserDetails } from "../auth";
import { useNavigate } from "react-router-dom";

const AddPost = () => {
  // for jodit editor
  const editor = useRef(null);
  const [content, setContent] = useState("");

  const [categories, setCategories] = useState([]);

  const navigate = useNavigate(); 

  const [user, setUser] = useState(undefined)

  const [post, setPost] = useState({
    title: "",
    categoryId: -1, //-1 means koi category set nhi h
    content: "",
  });

  useEffect(() => {

    setUser(getCurrentUserDetails());

    loadAllCategories()
      .then((data) => {
        // console.log(data);
        setCategories(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  //field changed function
  const fieldChanged = (event) => {
    setPost({ ...post, [event.target.name]: event.target.value });
  };

  const contentFieldChanged=(data)=>{
    setPost({...post, 'content':data})
  }

  const createPost=(event)=>{
    event.preventDefault();

    // console.log(post.categoryId);

    if(post.title.trim()===''){
      alert("title is required !")
    }

    if(post.categoryId.trim()===''){
      alert("choose a category yaar !")
    }

    if(post.content.trim()===''){
      alert("content cant be empty!")
    }

    //submit form to database(server)

    post['userId']=user.id;
    // console.log( post['userId'])
    doCreatePost(post).then(data=>{
      toast.success("post created")
      setPost({
        title:'',
        content:'',
        categoryId:''
    })
    navigate("/")

      // console.log(post)
    }).catch((error)=>{
        toast.error("error occured")
        // console.log(error)
    })
    





    
  }

  return (
    <div className="wrapper mt-1 ">
      {/* <h1>Add post</h1> */}

      <Card color="primary" inverse>
        {/* {JSON.stringify(post)} */}
        <CardBody>
          <h3>What's in your mind, {getCurrentUserDetails().name} !</h3>
          <hr />
          <h4>Create New Post </h4>
          <Form onSubmit={createPost}>
            <div className="my-3">
              <Label for="title">Title</Label>
              <Input
                type="text"
                id="title"
                name="title"
                placeholder="Enter title here"
                onChange={fieldChanged}
              />
              <br />
              <Label for="category">Select Category</Label>
              <Input
                type="select"
                id="category"
                name="categoryId"
                defaultValue={0}
                onChange={fieldChanged}
              >
                <option disabled value={0}>Choose Category</option>

                {categories.map((category) => (
                  <option value={category.categoryId} key={category.categoryId}>
                    {category.categoryTitle}
                  </option>
                ))}
              </Input>

              <br />
              <Label for="content">Content</Label>
              {/* <Input
                type="textarea"
                id="content"
                placeholder="Enter content here"
                style={{ height: "160px" }}
              /> */}

              <JoditEditor
                ref={editor}
                value={content}
                onChange={contentFieldChanged}
              />
            </div>

            <Container className="text-center">
              <Button type = "submit" color="success">Submit Post</Button>
              <Button color="warning" className="ms-3" type="reset">
                Reset
              </Button>
            </Container>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
};

export default AddPost;
