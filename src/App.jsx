import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Home from "./Pages/Home";
import Posts from "./Pages/Posts";
import PostDetail from "./Pages/PostDetail";
import PostNew from "./Pages/PostNew";
import PostEdit from "./Pages/PostEdit";
import NotFound from "./Pages/NotFound";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const deletePost = (id) => {
    const newPosts = posts.filter((post) => {
      return post.id !== id;
    });
    setPosts(newPosts);
  };

  const editPost = (id, title, content) => {
    const newPosts = posts.map((post) => {
      if (post.id === id) {
        return {
          ...post,
          title,
          content,
        };
      }

      return post;
    });

    setPosts(newPosts);
  };

  const addPost = (title, content) => {
    const maxId = Math.max(...posts.map((post) => post.id));

    const newPost = {
      id: maxId + 1,
      title,
      content,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setPosts([...posts, newPost]);

    return newPost.id;
  };

  useEffect(() => {
    fetch("/data/blog.json")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setPosts(data);

        setLoaded(true);
      });
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home posts={posts} loaded={loaded} />} />
          <Route path="posts" element={<Posts posts={posts} loaded={loaded} />} />
          <Route path="posts/new" element={<PostNew addPost={addPost} />} />
          <Route path="posts/:id" element={<PostDetail posts={posts} loaded={loaded} deletePost={deletePost} />} />
          <Route path="posts/:id/edit" element={<PostEdit posts={posts} loaded={loaded} editPost={editPost} />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
