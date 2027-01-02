
import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { ThemeProvider } from "./app/providers/ThemeProvider";
import { AuthProvider } from "./app/providers/AuthProvider";
import router from "./app/router";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: "12px",
              padding: "14px 16px",
              fontSize: "14px",
            },
            success: {
              duration: 4000,
            },
            error: {
              duration: 5000,
            },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
