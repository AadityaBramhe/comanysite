import React, {  createContext, useEffect, useState } from "react";

export const PostsContext = createContext();

export const PostsProvider = ({children}) => {

    const [posts , setPosts] = useState([]);
    const [currentPage , setCurrentPage] = useState(1);
    const perPage = 6;
 
     const Api = "https://jsonplaceholder.typicode.com/posts"

    useEffect(()=>{

        const fetchData = async () => {
            const res = await fetch(Api);
            const data = await res.json();
            console.log(data)
            setPosts(data);   
     }
     fetchData();
    },[]);

    const removePost = (id) => {
         const updated = posts.filter((p) => p.id !==id);
         setPosts(updated)
    }

    return(
        <PostsContext.Provider value={{posts , setPosts , currentPage, setCurrentPage, perPage, removePost}}>
            {children}
        </PostsContext.Provider>
    )

}

