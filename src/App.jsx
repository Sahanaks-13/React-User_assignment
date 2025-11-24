import { useState } from 'react'
import './App.css'
import UserList from "./components/UserList";
import PostList from "./components/PostList";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="container">
      {!selectedUser ? (
        <UserList onUserSelect={setSelectedUser} />
      ) : (
        <PostList user={selectedUser} onBack={() => setSelectedUser(null)} />
      )}
    </div>
  )
}

export default App
