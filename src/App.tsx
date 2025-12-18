import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import CreateItem from "./pages/CreateItem";
import DetailItem from "./pages/DetailItem";
import UpdateItem from "./pages/UpdateItem";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/create-item" element={<CreateItem />}></Route>
        <Route path="/update-item/:itemId" element={<UpdateItem />}></Route>
        <Route path="/item/:itemId" element={<DetailItem />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
