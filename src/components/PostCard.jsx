function PostCard({ post }) {
    return (
        <div style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "15px",
            marginBottom: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}>
            <h3 style={{ textTransform: "capitalize" }}>
                {post.title}
            </h3>

            <p style={{ color: "#555", marginTop: "10px" }}>
                {post.body}
            </p>

            <div style={{ marginTop: "10px", fontSize: "12px", color: "#888" }}>
                ID: {post.id} | User: {post.userId}
            </div>
        </div>
    );
}

export default PostCard;