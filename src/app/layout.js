import "./globals.css";
import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="logo">Portfolio</h1>
            <ul className="nav-menu">
              <li><Link href="/" className="nav-link">Home</Link></li>
              <li><Link href="/about" className="nav-link">About</Link></li>
              <li><Link href="/projects" className="nav-link">Projects</Link></li>
              <li><Link href="/contact" className="nav-link">Contact</Link></li>
            </ul>
          </div>
        </nav>

        {children}

        <footer className="footer">
          <div className="container">
            <p>&copy; 2025 AHMED MANAI. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}