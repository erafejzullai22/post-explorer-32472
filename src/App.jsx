import { useEffect, useState } from "react";

function App() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((data) => {
                setPosts(data);
                setLoading(false);
            });
    }, []);

    if (loading) return <h2>Loading...</h2>;

    return (
        <div>
            <h1>Post Explorer</h1>

            {posts.map((post) => (
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <small>ID: {post.id} | User: {post.userId}</small>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default App;