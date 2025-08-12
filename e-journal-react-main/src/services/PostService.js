
import { ourAxios, privateAxios } from './Helper'

export const createPost = (postData) => {
  //   console.log(postData);
  return privateAxios
    .post(
      `/api/user/${postData.userId}/category/${postData.categoryId}/posts`,
      postData
    )
    .then((response) => response.data);
};


//load all posts

export const loadAllPosts=(pageNumber, pageSize)=>{
  return ourAxios
    .get(`/api/posts?pageNumber=${pageNumber}&pageSize=${pageSize}&sortBy=addedDate&sortDir=desc`)
    .then((response) => response.data);
}

//load single post of given id
export const loadPost = (postId) => {
  return ourAxios.get("/api/posts/" + postId).then((response) => response.data);
};

