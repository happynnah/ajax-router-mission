import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostEdit({ posts, loaded, editPost }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (!loaded) {
    return <h2>Loading...</h2>;
  }
  const post = posts.find((post) => post.id === Number(id));
  if (!post) {
    return <h2>게시글을 찾을 수 없습니다.</h2>;
  }
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해주세요.");
      return;
    }

    editPost(post.id, title, content);

    navigate(`/posts/${post.id}`);
  };

  return (
    <div>
      <h1>게시글 수정</h1>
      <div>
        <label>제목</label>
        <br />
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
      </div>
      <br />
      <div>
        <label>내용</label>
        <textarea
          rows="10"
          cols="50"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
          }}
        />
      </div>
      <br />

      <button onClick={handleSubmit}>수정 완료</button>
      <button onClick={() => navigate(`/posts/${post.id}`)}>취소</button>
    </div>
  );
}

export default PostEdit;
