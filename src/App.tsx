import React from "react";
import { BrowserRouter as Router, Routes, Route,} from "react-router-dom";
import { Users } from "./pages/Users";
import { Posts } from "./pages/Posts";
import { Homepage } from "./pages/Homepage"; // <-- import ettik

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />   {/* <-- homepage */}
        <Route path="/users" element={<Users />} />
        <Route path="/posts" element={<Posts />} />
      </Routes>
    </Router>
  );
};

export default App;
