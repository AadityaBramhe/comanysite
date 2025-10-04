import React, { useContext } from "react";
import { PostsContext } from "./PostContext";



function CardItem({post}){
const {removePost} = useContext(PostsContext);

return(
    <div>
        <button onClick={()=> removePost(post.id)}>
        X
        </button>
        <h3>{post.title}</h3>
        <p>{post.body}</p>
    </div>
)

}
export default CardItem;