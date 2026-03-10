import { createBrowserRouter } from "react-router";
import Layout from "./components/layout";
import Dashboard from "./components/dashboard";
import CertificationWallet from "./components/certification-wallet";
import CertificationQR from "./components/certification-qr";
import VerificationScanner from "./components/verification-scanner";
import AddCertification from "./components/add-certification";
import EducationHub from "./components/education-hub";
import Login from "./components/login";
import WorkshopSignup from "./components/workshop-signup";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/dashboard/wallet",
        element: <CertificationWallet />,
      },
      {
        path: "/dashboard/qr/:certId",
        element: <CertificationQR />,
      },
      {
        path: "/dashboard/verify",
        element: <VerificationScanner />,
      },
      {
        path: "/dashboard/add-certification",
        element: <AddCertification />,
      },
      {
        path: "/dashboard/education",
        element: <EducationHub />,
      },
      {
        path: "/dashboard/workshop/:workshopId",
        element: <WorkshopSignup />,
      },
    ],
  },
]);