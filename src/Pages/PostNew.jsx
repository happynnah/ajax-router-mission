import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PostNew({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해 주세요.");
      return;
    }

    const newId = addPost(title, content);
    navigate(`/posts/${newId}`);
  };

  return (
    <div>
      <h1>새 글 작성</h1>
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
      <button onClick={handleSubmit}>등록</button>
    </div>
  );
}

export default PostNew;
