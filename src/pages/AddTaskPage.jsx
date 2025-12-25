import React, { useState } from "react";
import Header from "../components/Header";
import '../styles/AddTaskPage.css';
import { useNavigate } from "react-router-dom";

export default function AddTaskPage() {
    const navigate = useNavigate();
    const [titleError, setTitleError] = useState(false);
    const [addtask, updateaddtask] = useState("");
    const [discription, updatediscription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!addtask.trim() || !discription.trim()) {
            alert("Title aur Description required hai");
            return;
        }

        const newTask = {
            title: addtask.trim(),
            description: discription.trim(),
            status: "Pending",
            date: new Date().toLocaleDateString("en-GB", {
                weekday: "short",
                day: "2-digit",
                month: "long",
                year: "numeric",
            }),
        };

        const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];

        // 🔴 Duplicate check
        const isDuplicate = oldTasks.some(
            (task) =>
                task.title.toLowerCase() === newTask.title.toLowerCase() &&
                task.description.toLowerCase() === newTask.description.toLowerCase()
        );

        if (isDuplicate) {
            alert("Already Entered!!! ");
            return;
        }

        // ✅ Add new task
        const updatedTasks = [...oldTasks, newTask];
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));

        navigate("/");
    };
    return (
        <>
            <Header title="Add task" />
            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={addtask}
                    onChange={(e) => {
                        updateaddtask(e.target.value);
                        setTitleError(false);
                    }}
                    placeholder="Enter the title"
                    autoFocus
                    className={`AddTaskInput ${titleError ? "error" : ""}`}
                />

                <textarea
                    value={discription}
                    onChange={(e) => updatediscription(e.target.value)}
                    onFocus={() => {
                        if (!addtask.trim()) {
                            setTitleError(true);
                        }
                    }}
                    placeholder="Enter the description"
                    className="TextArea"
                />

                <div className="parent">
                    <button className="cancle" type="button" onClick={() => navigate("/")} >Cancel</button>
                    <button className="Add" type="submit"  >ADD</button>
                </div>
            </form>
        </>
    );
}