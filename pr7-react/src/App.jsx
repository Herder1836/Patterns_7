import { useState } from "react";
import UserPage from "./components/UserPage";
import AdminPage from "./components/AdminPage";
import SuperAdminPage from "./components/SuperAdminPage";

function App() {
  const [role, setRole] = useState("USER");

  const [users, setUsers] = useState([
    { id: 1, name: "Андрій", role: "USER", blocked: false },
    { id: 2, name: "Олена", role: "ADMIN", blocked: false },
    { id: 3, name: "Максим", role: "USER", blocked: true }
  ]);

  const [logs, setLogs] = useState([]);

  function addLog(text) {
    setLogs((prev) => [`${new Date().toLocaleTimeString()} — ${text}`, ...prev]);
  }

  function renderPage() {
    if (role === "ADMIN") {
      return <AdminPage users={users} setUsers={setUsers} addLog={addLog} />;
    }

    if (role === "SUPER_ADMIN") {
      return (
          <SuperAdminPage
              users={users}
              setUsers={setUsers}
              logs={logs}
              addLog={addLog}
          />
      );
    }

    return <UserPage addLog={addLog} />;
  }

  return (
      <div className="container">
        <h1>Практична робота №7</h1>
        <p className="subtitle">React: сторінки USER / ADMIN / SUPER ADMIN</p>

        <div className="card">
          <h2>Оберіть роль</h2>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
            <option value="SUPER_ADMIN">SUPER ADMIN</option>
          </select>
        </div>

        {renderPage()}
      </div>
  );
}

export default App;