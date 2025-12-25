import '../styles/EditPage.css';
import Header from "../components/Header";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";


export default function EditPage() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState("Pending");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [taskIndex, setTaskIndex] = useState(null);


    const location = useLocation();


    const options = [
        { label: "Pending", color: "#C4C4C4" },
        { label: "In Progress", color: "#F5A623" },
        { label: "Complete", color: "#4CAF50" },
    ];


    useEffect(() => {
        if (location.state) {
            setTaskIndex(location.state.index);
            setTitle(location.state.title || "");
            setDescription(location.state.description || "");
            setValue(location.state.status || "Pending");
        }
    }, [location.state]);


    const handleUpdate = (e) => {
        e.preventDefault();

        const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        if (taskIndex === null) return;

        tasks[taskIndex] = {
            ...tasks[taskIndex],
            title,
            description,
            status: value,
        };

        localStorage.setItem("tasks", JSON.stringify(tasks));

        navigate("/");
    };

    return (
        <>
            <Header title="Edit task" />
            <form className="form">
                <input type="text" value={title} placeholder="Enter the title" className="AddTaskInput" onChange={(e) => setTitle(e.target.value)} />
                <textarea type="text" value={description} placeholder="Enter the description " className="TextArea" onChange={(e) => setDescription(e.target.value)} />
                <div className="dropdown-wrapper">
                    {/* Selected Field */}
                    <div className="dropdown-field" onClick={() => setOpen(!open)}>
                        <div className="left">
                            <span
                                className="dot"
                                style={{
                                    backgroundColor: options.find(o => o.label === value).color,
                                }}
                            />
                            {value}
                        </div>
                        <span className={`arrow ${open ? "up" : ""}`}>⌄</span>
                    </div>

                    {/* Dropdown List */}
                    {open && (
                        <div className="dropdown-list" >
                            {options.map((opt) => (
                                <div
                                    key={opt.label}
                                    className="dropdown-item"
                                    onClick={() => {
                                        setValue(opt.label);
                                        setOpen(false);
                                    }}
                                >
                                    <span className="dot" style={{ backgroundColor: opt.color }} />
                                    {opt.label}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="parent">
                    <button className="cancle" onClick={() => navigate("/")} >Cancel</button>
                    <button className="Update" onClick={handleUpdate } >Update</button>
                </div>
            </form>
        </>
    );
}