import AppLayout from '@/components/app-layout';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout pageTitle="Dashboard">{children}</AppLayout>;
}
