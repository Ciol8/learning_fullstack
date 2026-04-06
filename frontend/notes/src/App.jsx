import './App.css';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home.jsx';
import CreatePost from './pages/CreatePost.jsx';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Link to="/createpost">Create a post</Link>
        <Link to="/">Homepage</Link>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createpost" element={<CreatePost />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
