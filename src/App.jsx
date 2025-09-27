import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Who is in this old photo?</h1>
      <p>Tips for tracing family photos online, and a tool for finding related pictures.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Old photos match poorly; treat results as hints.</small></p>
    </main>
  );
}
