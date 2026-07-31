import "./globals.css";
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: "Customer Profile Form - RESOL CRM",
  description: "Customer Profile Form for RESOL CRM",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  );
}
