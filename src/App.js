import Header from './components/Header';
import TodoList from './components/TodoList';
import AddButton from './components/AddButton';
import './App.css';
import MainPage from './pages/MainPage';
import AddTaskPage from './pages/AddTaskPage';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import EditPage from './pages/EditPage';

function App() {
  return (
  <BrowserRouter>
      <div className="main-container">
        <div className="app-container">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/add-task" element={<AddTaskPage />} />
            <Route path="/edit-task" element={<EditPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
    
  );
}

export default App;
 