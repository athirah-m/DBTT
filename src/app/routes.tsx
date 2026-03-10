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
import RedirectToDashboard from "./components/redirect-to-dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
    errorElement: <RedirectToDashboard />,
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <RedirectToDashboard />,
  },
  {
    path: "/dashboard",
    element: <Layout />,
    errorElement: <RedirectToDashboard />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "wallet",
        element: <CertificationWallet />,
      },
      {
        path: "qr/:certId",
        element: <CertificationQR />,
      },
      {
        path: "verify",
        element: <VerificationScanner />,
      },
      {
        path: "add-certification",
        element: <AddCertification />,
      },
      {
        path: "education",
        element: <EducationHub />,
      },
      {
        path: "workshop/:workshopId",
        element: <WorkshopSignup />,
      },
    ],
  },
  // Catch-all route for any unmatched paths - redirects to dashboard
  {
    path: "*",
    element: <RedirectToDashboard />,
  },
]);