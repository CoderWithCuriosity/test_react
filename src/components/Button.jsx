export default function Button({ text, bg}) {
  return (
    <div style={{
        margin: "10px 0px"
    }}>
      <button
        style={{
          color: "white",
          backgroundColor: bg,
          padding: "0 16px",
          width: "200px",
          height: "48px",
          border: "none",
          borderRadius: "10px",
          fontSize: "20px"
        }}
      >
        {text}
      </button>
    </div>
  );
}
