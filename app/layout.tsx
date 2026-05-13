import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TimeInvoice — Track Billable Time to Invoice Conversion",
  description: "Monitor unbilled hours and get automated alerts when tracked time hasn't been invoiced. Never leave money on the table again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a20349d6-5a18-49a2-8d0e-ebf4743676e7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
