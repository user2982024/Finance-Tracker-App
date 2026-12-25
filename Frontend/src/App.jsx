import { RouterProvider } from "react-router-dom";
import router from "./app/router";
import { ThemeProvider } from "./app/providers/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router}/>
    </ThemeProvider>

  )
}

export default App;