import { Route, Routes } from "react-router-dom";

import Morning from "./pages/Morning/Morning";
import Day from "./pages/Day/Day";
import Night from "./pages/Night/Night";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Morning />} />
      <Route path="/day" element={<Day />} />
      <Route path="/night" element={<Night />} />
    </Routes>
  );
};

export default App;
