import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import ClassComponent from "./component/pages/classComponent";
import Events from "./component/events/events";
import Header from "./component/header/header";

const router = createBrowserRouter([
  {
    path: "/azi",
    element: <Header/>
  },
  {
    path: "/",
    element: <ClassComponent/>
  },

  {
    path: "/aziza",
    element: <Events/>, 
  },
]);

function App() {
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App 
