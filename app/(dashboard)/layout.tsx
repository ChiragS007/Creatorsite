import { AppChrome } from "@/components/shared/AppChrome";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppChrome>{children}</AppChrome>;
}
