import React, { useContext } from "react";
import { PostsContext } from "./PostContext";
import CardItem from "./CardItem";
import Pagination from "./Pagiantion";



function PostList() {
    const { posts, currentPage, perPage } = useContext(PostsContext);
    const start = (currentPage - 1) * perPage;

    const currentItems = posts.slice(start,start+perPage);



    return (
        <div>
          <div>
            {currentItems.map((post) =>(
                <CardItem key={post.id} post={post}/>
            ))}
          </div>
          <Pagination/>
        </div>
    )
}
export default PostList;