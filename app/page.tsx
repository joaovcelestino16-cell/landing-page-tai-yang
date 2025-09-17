export default function Home() {
  return (
    <div style={{ width: "100vw", height: "100vh", margin: 0, padding: 0 }}>
      <iframe
        src="/landing/index.html"
        style={{ 
          border: "0", 
          width: "100%", 
          height: "100%",
          display: "block"
        }}
        title="Landing"
      />
    </div>
  );
}
