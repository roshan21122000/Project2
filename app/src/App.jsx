import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setPosts, stopLoading } from "./Redux/slice";
import CardGrid from "./Components/CardGrid";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      dispatch(setPosts(data));
      dispatch(stopLoading());
    }, 5000); // 5 seconds loading
  }, []);

  return <CardGrid />;
}

export default App;
