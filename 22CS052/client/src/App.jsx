import { useEffect } from "react";
import LoggerDemo from "./components/LoggerDemo.jsx";
import { getAuthToken } from "./api";

function App() {
  useEffect(() => {
    getAuthToken();
  }, []);

  return (
    <div>
      <LoggerDemo />
    </div>
  );
}

export default App;
