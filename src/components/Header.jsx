import React from "react";
import { useNavigate } from "react-router-dom";
import '../styles/Header.css'

export default function Header({ title }) {
const navigate=useNavigate();

    return (
        <header className="header">
            {title === "Add task" && (
                <i
                    className="fa-solid fa-arrow-left fa-xl"
                    onClick={() => {
                        navigate("/");
                    }}
                ></i>
            )}
            {title === "Edit task" && (
                <i
                    className="fa-solid fa-arrow-left fa-xl"
                    onClick={() => {
                        navigate("/");
                    }}
                ></i>
            )}
            <h1 className=" header h1">{title}</h1>
        </header>
    );
}