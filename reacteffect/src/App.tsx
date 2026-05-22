import { useEffect, useState, useRef } from "react";
import axios from "axios";
import OutputComponent from "./components/OutputComponent";

export interface User {
  id: number;
  username: string;
  email: string;
}

function App() {
  const [output, setOutput] = useState<User[]>([]);
  const loading = useRef(true);

  useEffect(() => {
    loading.current = true;
    axios.get("http://localhost:3000/users")
      .then((response) => {
        loading.current = false;
        setOutput(response.data);
      })
      .catch((error) => {
        loading.current = false;
        console.error("Error fetching users:", error);
      });
  }, []);

  const handleDelete = (id: number) => {
    axios.delete(`http://localhost:3000/users/${id}`)
      .then(() => {
        setOutput((prevUsers) => prevUsers.filter((user) => user.id !== id));
      })
      .catch((error) => {
        console.error("Error deleting user:", error);
      });
  };

  return <OutputComponent users={output} info={loading.current} onDelete={handleDelete} />;
}

export default App;
