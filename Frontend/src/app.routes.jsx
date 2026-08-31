import {createBrowserRouter} from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import AppLayout from "./features/interview/pages/AppLayout";
import Reports from "./features/interview/pages/Reports";


export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        // Wrap all protected routes inside the AppLayout
        path: "/",
        element: (
            <Protected>
                <AppLayout />
            </Protected>
        ),
        children: [
            {
                path: "Home", // maps to /Home
                element: <Home />
            },
            {
                path: "interview/:interviewId", // maps to /interview/:interviewId
                element: <Interview />
            },
            {
                path: "reports",
                // Eventually, you can cut the "Recent Reports" code out of Home.jsx 
                // and put it in a new component called <MyReports />. 
                // For now, you can just render a placeholder:
                element: <Reports />
            }
        ]
    }
]);