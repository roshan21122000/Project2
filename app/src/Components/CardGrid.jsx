import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removePost } from "../Redux/slice";
import Pagination from "./Pagination";

function CardGrid() {
  const { posts, page, perPage, loading } = useSelector(state => state.posts);
  const dispatch = useDispatch();

  if (loading) return <h1>Loading...</h1>;

  const start = (page - 1) * perPage;
  const cards = posts.slice(start, start + perPage);

  const handleDelete = (id) => {
    dispatch(removePost(id));
  };

  return (
    <div>
      <h1>Posts</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
        {cards.map(post => (
          <div key={post.id} style={{ padding: "10px", border: "1px solid black" }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button
              style={{ background: "red", color: "white", padding: "5px" }}
              onClick={() => handleDelete(post.id)}
            >
              ❌
            </button>
          </div>
        ))}
      </div>

      <Pagination />
    </div>
  );
}

export default CardGrid;
