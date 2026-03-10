import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  QrCode,
  Scan,
  CheckCircle,
  XCircle,
  Award,
  Calendar,
  Shield,
  AlertTriangle,
  User,
  FileText,
} from "lucide-react";

type ScanStatus = "idle" | "scanning" | "verified" | "invalid";

export default function VerificationScanner() {
  const [scanStatus, setScanStatus] = useState<ScanStatus>("idle");

  const verifiedData = {
    welderName: "Marcus Chen",
    welderPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    certType: "AWS D17.1 Aerospace Welding",
    certNumber: "AWS-AER-2024-001",
    issuer: "CAAS - Civil Aviation Authority",
    issueDate: "Jan 15, 2024",
    expiryDate: "Dec 15, 2026",
    status: "valid",
  };

  const handleScan = () => {
    setScanStatus("scanning");
    // Simulate scanning delay
    setTimeout(() => {
      setScanStatus("verified");
    }, 2000);
  };

  const resetScanner = () => {
    setScanStatus("idle");
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </Link>
            <div className="flex-1">
              <h1 className="text-lg font-bold text-gray-900">Verify Certification</h1>
              <p className="text-xs text-gray-500">Employer verification portal</p>
            </div>
            <Shield className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Scanner Interface */}
        {scanStatus === "idle" && (
          <>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <QrCode className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Ready to Scan
                </h2>
                <p className="text-sm text-gray-500">
                  Position the welder's QR code within the frame
                </p>
              </div>

              {/* Camera Frame Simulation */}
              <div className="relative bg-gray-900 rounded-xl overflow-hidden mb-6">
                <div className="aspect-square flex items-center justify-center">
                  <div className="relative w-48 h-48">
                    {/* Corner Brackets */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-500"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-500"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-500"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-500"></div>
                    
                    {/* Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Scan className="w-16 h-16 text-green-500/30" />
                    </div>

                    {/* Scanning Line Animation */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                      <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleScan}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Scan className="w-5 h-5" />
                Start Scanning
              </button>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex gap-3">
                <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-blue-900 mb-1">
                    For Employers
                  </p>
                  <p className="text-xs text-blue-700">
                    Use this tool to verify welder certifications before hiring or during
                    inspections.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Scanning State */}
        {scanStatus === "scanning" && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="absolute inset-0 border-4 border-green-200 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Scan className="w-10 h-10 text-green-600" />
                </div>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Scanning...</h2>
              <p className="text-sm text-gray-500">
                Verifying certification authenticity
              </p>
            </div>
          </div>
        )}

        {/* Verified Result */}
        {scanStatus === "verified" && (
          <>
            {/* Success Banner */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                ✓ Verified
              </h2>
              <p className="text-green-100">
                Certification is authentic and valid
              </p>
            </div>

            {/* Welder Information */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-green-500">
                  <img
                    src={verifiedData.welderPhoto}
                    alt={verifiedData.welderName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {verifiedData.welderName}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600">Certified Welder</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-gray-500" />
                    <span className="text-xs text-gray-500">Certification Type</span>
                  </div>
                  <p className="font-semibold text-gray-900">{verifiedData.certType}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Cert Number</p>
                    <p className="text-xs font-mono font-semibold text-gray-900">
                      {verifiedData.certNumber}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <p className="text-xs text-gray-500 mb-1">Status</p>
                    <div className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-xs font-semibold text-green-600">
                        Valid
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-gray-500" />
                    <span className="text-xs text-gray-500">Issuing Authority</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {verifiedData.issuer}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center gap-1 mb-1">
                      <Calendar className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-500">Issued</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {verifiedData.issueDate}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="flex items-center gap-1 mb-1">
                      <Calendar className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-500">Expires</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      {verifiedData.expiryDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={resetScanner}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
              >
                Scan Another Certificate
              </button>
              <button className="w-full bg-white hover:bg-gray-50 text-gray-900 font-semibold py-3 rounded-xl border border-gray-300 transition-colors">
                Download Verification Report
              </button>
            </div>
          </>
        )}

        {/* Invalid Result (Example) */}
        {scanStatus === "invalid" && (
          <>
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                ✗ Invalid
              </h2>
              <p className="text-red-100">
                Certification could not be verified
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-amber-900 mb-1">Warning</p>
                  <p className="text-xs text-amber-700">
                    This certificate may be expired, revoked, or fraudulent. Do not
                    proceed with hiring.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={resetScanner}
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}