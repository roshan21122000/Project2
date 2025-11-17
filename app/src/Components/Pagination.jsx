import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setPage } from "../Redux/slice";

function Pagination() {
  const dispatch = useDispatch();
  const { posts, page, perPage } = useSelector(state => state.posts);
  const totalPages = Math.ceil(posts.length / perPage);

  return (
    <div style={{ marginTop: "20px" }}>
      <button disabled={page === 1} onClick={() => dispatch(setPage(page - 1))}>
        Prev
      </button>

      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          onClick={() => dispatch(setPage(i + 1))}
          style={{ margin: "5px", fontWeight: page === i + 1 ? "bold" : "normal" }}
        >
          {i + 1}
        </button>
      ))}

      <button disabled={page === totalPages} onClick={() => dispatch(setPage(page + 1))}>
        Next
      </button>
    </div>
  );
}

export default Pagination;
