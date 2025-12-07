import "./globals.css";
import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "QOps Dashboard",
  description: "Lightweight TestOps dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 bg-slate-900/60 border-l border-slate-800">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
