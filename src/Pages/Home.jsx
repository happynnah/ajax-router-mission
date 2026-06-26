import { Link } from "react-router-dom";
function Home({ posts, loaded }) {
  console.log("loaded :", loaded);
  console.log("posts :", posts);
  if (!loaded) {
    return <h2>Loading...</h2>;
  }

  const latestPosts = [...posts].sort((a, b) => b.id - a.id).slice(0, 3);
  console.log("latestPosts :", latestPosts);

  return (
    <div>
      <h2>My Blog</h2>
      <p>React Router로 목록/상세/작성/수정/삭제를 연습하는 미션입니다.</p>
      <h3>최신 글</h3>
      {latestPosts.map((post) => (
        <div key={post.id}>
          <Link to={`/posts/${post.id}`}>
            <h4>{post.title}</h4>
          </Link>

          <p>{post.createdAt}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;
