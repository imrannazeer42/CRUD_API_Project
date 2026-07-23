import { BrowserRouter, Route, Routes } from "react-router-dom";
// import AxiosAPI from "./Components/Fetch API/AxiosAPI";
// import FetchAPI from "./Components/Fetch API/FetchAPI";
// import LoaderAPI from "./Components/Fetch API/LoaderAPI";
// import { RouterProvider } from "react-router";
import Home from "./Components/CRUD_Pro/Home";
import Create from "./Components/CRUD_Pro/Create";
import Update from "./Components/CRUD_Pro/Update";
import Read from "./Components/CRUD_Pro/Read";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/create" element={<Create />}></Route>
          <Route path="/update/:id" element={<Update />}></Route>
          <Route path="/read/:id" element={<Read />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
