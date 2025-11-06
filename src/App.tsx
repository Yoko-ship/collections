import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./components/Root";
import Main from "./components/Main";
import Values from "./components/Values";
import CreateData from "./components/CreateData";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Main /> },
      { path: "/movies", element: <Values /> },
      { path: "/games", element: <Values /> },
      { path: "/books", element: <Values /> },
      { path: "/create", element: <CreateData /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
