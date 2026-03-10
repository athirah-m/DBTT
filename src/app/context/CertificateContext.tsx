import { createContext, useContext, useState, ReactNode } from "react";

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  certNumber: string;
  issueDate: string;
  expiryDate: string;
  status: "valid" | "pending" | "expiring" | "expired";
  fileUrl?: string;
  fileName?: string;
}

interface CertificateContextType {
  certificates: Certificate[];
  addCertificate: (cert: Omit<Certificate, "id" | "status">) => void;
}

const CertificateContext = createContext<CertificateContextType | undefined>(
  undefined
);

export function CertificateProvider({ children }: { children: ReactNode }) {
  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: "1",
      name: "AWS D17.1 Aerospace Welding",
      issuer: "AWS - American Welding Society",
      certNumber: "AWS-AER-2024-001",
      issueDate: "2024-01-15",
      expiryDate: "2027-01-15",
      status: "valid",
      fileName: "AWS_D17.1_Certificate.pdf",
      fileUrl: "data:application/pdf;base64,sample", // Mock URL for demo
    },
    {
      id: "2",
      name: "ASME Section IX Pressure Vessel",
      issuer: "ASME - American Society of Mechanical Engineers",
      certNumber: "ASME-IX-2024-892",
      issueDate: "2024-02-20",
      expiryDate: "2027-02-20",
      status: "valid",
      fileName: "ASME_Section_IX.pdf",
      fileUrl: "data:application/pdf;base64,sample",
    },
    {
      id: "3",
      name: "FAA Airframe Welding Certification",
      issuer: "FAA - Federal Aviation Administration",
      certNumber: "FAA-AFW-2023-4521",
      issueDate: "2023-11-10",
      expiryDate: "2026-11-10",
      status: "valid",
    },
    {
      id: "4",
      name: "EASA Part-66 Welding License",
      issuer: "EASA - European Aviation Safety Agency",
      certNumber: "EASA-P66-W-2024-338",
      issueDate: "2024-03-05",
      expiryDate: "2026-05-20",
      status: "expiring",
    },
    {
      id: "5",
      name: "API 1104 Pipeline Welding",
      issuer: "API - American Petroleum Institute",
      certNumber: "API-1104-2023-7732",
      issueDate: "2023-08-15",
      expiryDate: "2026-08-15",
      status: "valid",
    },
  ]);

  const addCertificate = (cert: Omit<Certificate, "id" | "status">) => {
    const newCert: Certificate = {
      ...cert,
      id: Date.now().toString(),
      status: "pending", // New certificates start as pending verification
    };
    setCertificates((prev) => [newCert, ...prev]); // Add to beginning of list
  };

  return (
    <CertificateContext.Provider value={{ certificates, addCertificate }}>
      {children}
    </CertificateContext.Provider>
  );
}

export function useCertificates() {
  const context = useContext(CertificateContext);
  if (context === undefined) {
    throw new Error("useCertificates must be used within a CertificateProvider");
  }
  return context;
}