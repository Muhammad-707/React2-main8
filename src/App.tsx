import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import Layout from "./layout/layout";
import { Suspense } from "react";
import { Appl, Admin, Job, Main } from "./router/router";
import MainInfo from "./pages/MainInfo";


export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Main />
            </Suspense>
          ),
        },
        {
          path: "MainInfo/:id", 
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <MainInfo />
            </Suspense>
          ),
        },
        {
          path: "Job",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Job />
            </Suspense>
          ),
        },
        {
          path: "Admin",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Admin />
            </Suspense>
          ),
        },
        {
          path: "Appl",
          element: (
            <Suspense fallback={<div>Load...</div>}>
              <Appl />
            </Suspense>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
