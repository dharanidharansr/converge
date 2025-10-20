import React from "react";
import ReactDOM from "react-dom/client";
import { ConvergeFeedback } from "./index.jsx";

// Test/Demo App for local development
function App() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Converge SDK - Local Testing</h1>
      <p>This is a test page for developing the Converge SDK locally.</p>
      
      {/* Test the ConvergeFeedback component */}
      <ConvergeFeedback
        projectId={import.meta.env.VITE_TEST_PROJECT_ID}
        firebaseUid={import.meta.env.VITE_TEST_FIREBASE_UID}
        theme="light"
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
