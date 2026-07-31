import "./App.css";
import Layout from "./app/layout";
import Assignments from "./components/Pages/Assignments";
import Calendar from "./components/Pages/Calendar";
import Courses from "./components/Pages/Courses";
import DashboardPage from "./components/Pages/Dashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Messages from "./components/Pages/Messages";
import Community from "./components/Pages/Community";
import Settings from "./components/Pages/Settings";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/community" element={<Community />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
