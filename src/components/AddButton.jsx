
import React from "react";
import "../styles/Add_Button.css";
import { useNavigate } from "react-router-dom";

export default function AddButton() {
  const navigate = useNavigate();

  return (
    <div
      className="button"
      onClick={() => navigate("/add-task")}
    >
      +
    </div>
  );
}
