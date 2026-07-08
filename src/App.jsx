import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { initFlowbite } from "flowbite";
import ClientLayout from "./layouts/ClientLayout";

function App() {
  useEffect(() => {
    initFlowbite();
  }, []);
  return <ClientLayout />;
}

export default App;
