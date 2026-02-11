import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import { FaTerminal, FaRocket, FaMobileAlt, FaDesktop } from "react-icons/fa";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gemini Community | Link, Upload, Attach",
  description: "A hub for Gemini CLI and Antigravity developers to showcase their software.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="navbar navbar-expand-lg navbar-dark sticky-top">
          <div className="container">
            <a className="navbar-brand d-flex align-items-center gap-2" href="/">
              <FaTerminal className="text-accent" />
              <span className="fw-bold">Gemini Community</span>
            </a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto gap-3">
                <li className="nav-item">
                  <a className="nav-link" href="/projects">Projects</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/upload">
                    <button className="btn btn-accent btn-sm px-3 rounded-pill">Upload</button>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <main className="min-vh-100">
          {children}
        </main>

        <footer className="footer text-muted">
          <div className="container text-center">
            <div className="d-flex justify-content-center gap-4 mb-3 fs-5">
              <FaDesktop title="Desktop Apps Ready" />
              <FaMobileAlt title="Mobile Apps Ready" />
              <FaRocket title="Web Ready" />
            </div>
            <p className="mb-0">&copy; 2026 Gemini Community Hub. Built for builders.</p>
          </div>
        </footer>

        {/* Bootstrap JS Bundle */}
        <script
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz"
          crossOrigin="anonymous"
          async
        ></script>
      </body>
    </html>
  );
}