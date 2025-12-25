import React from "react";
import Header from "../components/Header";
import Todo_List from "../components/TodoList";
import Add_Button from "../components/AddButton";


export default function Main_page(){
    
    
    
    return(
        <>
        <Header title="TO-DO APP"/>
        <div className="todo-list">
            <Todo_List/>
        </div>
        <div className="Add_Button">
            <Add_Button/>
        </div>
          </>
        
    );

}