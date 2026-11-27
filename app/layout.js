import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "SiteGrade — A clearer picture of your website",
  description: "Understand your website's performance, accessibility and technical quality with a real Lighthouse audit.",
  openGraph: { title: "SiteGrade — A clearer picture of your website", description: "A thoughtful, actionable website quality report.", type: "website" }
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Navbar /><main id="main">{children}</main><Footer /></body></html>;
}
