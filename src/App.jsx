 

import React, { useEffect, useState } from "react";
import { PostsProvider } from "./PostContext";
import PostList from "./PostList";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <h3>Loading...</h3>;

  return (
    <PostsProvider>
      <div>
        <h1>Posts</h1>
        <PostList />
      </div>
    </PostsProvider>
  );
}

export default App;
