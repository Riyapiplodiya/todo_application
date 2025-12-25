import React from "react";
import '../styles/Search.css';


export default function Search({ search, setSearch }) {

    return (
        <div className="search_div">
            <svg
                className="search-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="white"
            >
                <path
                    d="M21 21L15.8 15.8M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z"
                    stroke="blue"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </svg>
            <input
                
                type="text"
                value={search}
                  onChange={(e) => setSearch(e.target.value)}
                placeholder='Search To-Do'
            />
        </div>


    );
}