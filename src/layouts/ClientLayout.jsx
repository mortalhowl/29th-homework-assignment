import Home from "../pages/client/Home";
export default function ClientLayout() {
  return (
    <div
      className="p-5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/bgmovie.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        width: "100%",
      }}
    >
      <Home />
    </div>
  );
}
