import { useParams, useNavigate } from "react-router-dom";

function PostDetail({ posts, loaded, deletePost }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (!loaded) {
    return <h2>Loading...</h2>;
  }

  const post = posts.find((post) => {
    return post.id === Number(id);
  });

  if (!post) {
    return <h2>게시글을 찾을 수 없습니다.</h2>;
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.createAt}</p>
      <hr />
      <p>{post.content}</p>
      <div>
        <button
          onClick={() => {
            navigate(`/posts/${post.id}/edit`);
          }}
        >
          수정
        </button>
        <button
          onClick={() => {
            const isDelete = window.confirm("정말 삭제하시겠습니까?");
            if (isDelete) {
              deletePost(post.id);
              navigate("/posts");
            }
          }}
        >
          삭제
        </button>
      </div>
    </div>
  );
}

export default PostDetail;
