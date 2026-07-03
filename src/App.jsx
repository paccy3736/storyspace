import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import StoryList from './pages/StoryList';
import StoryDetails from './pages/StoryDetails';
import AddStory from './pages/AddStory';
import EditStory from './pages/EditStory';
import Login from './pages/Login';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <NavBar />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Navigate to="/stories" replace />} />
            <Route path="/stories" element={<StoryList />} />
            <Route path="/stories/new" element={<AddStory />} />
            <Route path="/stories/:id" element={<StoryDetails />} />
            <Route path="/stories/:id/edit" element={<EditStory />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
