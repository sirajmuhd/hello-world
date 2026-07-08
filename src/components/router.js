import { createBrowserRouter } from "react-router-dom";
import Aboutus from "./Aboutus";
import App from "../App";
import Greetings from "./Greetings"
import ListPost from "./blog/ListPost";
import Login from "./auth/Login";
import Register from "./auth/register";
const router = createBrowserRouter([
    { path: '', element: <App/> },
    { path: 'aboutus', element: <Aboutus/> },
    { path: 'greeting/:name', element: <Greetings/>},
    { path: 'ListPost', element: <ListPost/>},
    { path: 'register', element:<Register/>},
    { path: 'login', element: <Login/>}

])


export default router;