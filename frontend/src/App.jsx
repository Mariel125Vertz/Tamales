import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Menu from "./pages/Menu";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Dueno from "./pages/Dueno";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";

function App() {

  return (
    <BrowserRouter>
   <Navbar />
   <CartDrawer />
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/admin"
          element={<Admin />}
        />

        <Route
          path="/dueno"
          element={<Dueno />}
        />
        <Route
          path="/menu"
          element={<Menu />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;