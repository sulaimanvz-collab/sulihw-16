import { Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import "./index.css";

import Home from "./pages/Home/Home";
import Education from "./pages/Education/Education";
import FuturePlans from "./pages/FuturePlans/FuturePlans";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/education" element={<Education />} />
        <Route path="/future-plans" element={<FuturePlans />} />
      </Routes>
    </>
  );
};

export default App;
