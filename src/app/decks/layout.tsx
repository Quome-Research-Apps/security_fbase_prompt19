import AppLayout from '@/components/app-layout';

export default function DecksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout pageTitle="Decks">{children}</AppLayout>;
}
