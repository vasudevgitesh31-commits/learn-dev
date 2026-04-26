import Navbar from "@/components/layout/Navbar";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#0d0d1a" }}>
      <Navbar />
      <div>{children}</div>
    </div>
  );
}
