import { Outlet } from "react-router";
import { CertificateProvider } from "../context/CertificateContext";

export default function Layout() {
  return (
    <CertificateProvider>
      <Outlet />
    </CertificateProvider>
  );
}
