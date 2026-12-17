import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

class AppBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    return this.state.error ? (
      <main
        style={{
          padding: 32,
          color: "#172137",
          fontFamily: "Segoe UI, Tahoma, sans-serif",
          direction: "rtl",
        }}
      >
        <h1>حدث خطأ في عرض الصفحة</h1>
        <p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {import.meta.env.DEV
            ? String(this.state.error?.stack || this.state.error?.message || this.state.error || "خطأ غير معروف")
            : "حدث خطأ غير متوقع أثناء عرض الصفحة. يرجى إعادة التحميل."}
        </p>
        <button type="button" onClick={() => window.location.reload()}>إعادة تحميل الصفحة</button>
      </main>
    ) : (
      this.props.children
    );
  }
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppBoundary>
      <App />
    </AppBoundary>
  </React.StrictMode>,
);
