import { useEffect, useState } from "react";
import Loader from "./Loader";

export default function PostList({ user, onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${user.id}`
        );
        if (!res.ok) throw new Error("Failed to fetch posts!");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [user]);

  if (loading) return <Loader />;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <button className="backBtn" onClick={onBack}>Back to Users</button>
      <h2>Posts by {user.name}</h2>

      <div className="posts">
        {posts.map((p) => (
          <div key={p.id} className="post">
            <h4>{p.title}</h4>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
