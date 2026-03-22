import { FocusedHeader } from "@/components/layout/FocusedHeader";

export default function FocusedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas">
      <FocusedHeader />
      <main>{children}</main>
    </div>
  );
}
