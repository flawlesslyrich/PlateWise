import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children, planCount }) {
  return (
    <div className="layout">
      <Navbar planCount={planCount} />
      <main className="content">{children}</main>
      <Footer />
    </div>
  );
}
