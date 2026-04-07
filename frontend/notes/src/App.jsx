import './App.css';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home.jsx';
import CreatePost from './pages/CreatePost.jsx';
import Post from './pages/Post.jsx';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <div className='navbar'>

          <Link to="/createpost">Create a post</Link>
          <Link to="/">Homepage</Link>

        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/createpost" element={<CreatePost />} />
          <Route path="/post/:id" element={<Post />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
