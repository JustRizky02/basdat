import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Register from './pages/register';
import Login from './pages/login';
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import Listvilla from "./pages/villa/villa";
import DetailVilla from "./pages/villa/detail_villa";
import Bantuan from "./pages/bantuan/bantuan";
import TentangKami from "./pages/tentang_kami/tentang_kami";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path:'/register',
        element:<Register />,
    },
    {
        path:'/login',
        element:<Login />,
    },
    {
        path:'/List',
        element:<Listvilla />,
    },
    {
        path:'/List/detail',
        element:<DetailVilla />,
    },
    {
        path:'/Bantuan',
        element:<Bantuan />,
    },
    {
        path:'/Tentangkami',
        element:<TentangKami />,
    },
]);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
