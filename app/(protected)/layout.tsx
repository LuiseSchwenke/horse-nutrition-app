import ProtectedNavbar from "@/components/ProtectedNavbar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <ProtectedNavbar />
      {children}
    </div>
  );
}