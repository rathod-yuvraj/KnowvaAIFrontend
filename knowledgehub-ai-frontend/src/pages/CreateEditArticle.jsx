import { useState } from "react";
import ReactQuill from "react-quill";
import api from "../services/api";
import { improveContent } from "../services/aiService";
import "react-quill/dist/quill.snow.css";

function CreateEditArticle() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  const publish = async () => {
    await api.post("/articles", {
      title,
      category,
      content,
      tags,
    });
    alert("Article Published");
  };

  const improve = async () => {
    const res = await improveContent(title, content);
    setContent(res.improvedContent);
  };

  return (
    <div>
      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Category" onChange={(e) => setCategory(e.target.value)} />
      <input placeholder="Tags (comma separated)" onChange={(e) => setTags(e.target.value)} />

      <ReactQuill value={content} onChange={setContent} />

      <button onClick={improve}>Improve with AI</button>
      <button onClick={publish}>Publish</button>
    </div>
  );
}

export default CreateEditArticle;