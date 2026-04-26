function PostCard({ post }) {
  return (
      <div style={styles.card}>
        <h3 style={{ textTransform: "capitalize" }}>
          {post.title}
        </h3>

        <p>{post.body}</p>

        <small>
          ID: {post.id} | User: {post.userId}
        </small>
      </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },
};

export default PostCard;