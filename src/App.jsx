import { Routes, Route } from "react-router-dom";
import { useState } from "react";
//components
import Account from "./components/Account";
import NavBar from "./components/NavBar";
import AuthForm from "./components/AuthForm";
import Splash from "./components/Splash";
import PlantList from "./components/PlantList";
import PlantDetail from "./components/PlantDetail";
import PlantForm from "./components/PlantForm";
//styles
import "./App.css";

function App() {
  const [token, setToken] = useState(null);

  return (
    <section>
      <NavBar token={token} setToken={setToken} />
      <Routes>
        <Route
          path="/"
          element={!token ? <Splash /> : <PlantList token={token} />}
        />
        <Route path="/register" element={<AuthForm setToken={setToken} />} />
        <Route path="/login" element={<AuthForm setToken={setToken} />} />
        <Route path="/plants/:id" element={<PlantDetail token={token} />} />
        <Route path="/plant" element={<PlantForm token={token} />} />
        <Route path="/user" element={<Account token={token} />} />
      </Routes>
    </section>
  );
}

export default App;
