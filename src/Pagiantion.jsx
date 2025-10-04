import React from "react";
import { PostsContext } from "./PostContext";
import { useContext } from "react";

function Pagination() {
    const { posts, currentPage, setCurrentPage, perPage } = useContext(PostsContext);
    const totalPages = Math.ceil(posts.length / perPage);

    return (
        <div>
            <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
                <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                >
                    {i + 1}
                </button>
            ))}
            <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                next
            </button>
        </div>
    )
}
export default Pagination