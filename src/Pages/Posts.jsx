import { Link } from "react-router-dom";

function Posts({ posts, loaded }) {
  if (!loaded) {
    return <h2>Loading...</h2>;
  }
  return (
    <div>
      <h2>게시글 목록</h2>

      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/posts/${post.id}`}>
            <h3>{post.title}</h3>
          </Link>
          <p>{post.createdAt}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
