import Header from "@/components/MainHeader";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-t from-slate-100 to-white dark:to-slate-950 dark:from-black">
      <Header />
      {children}
    </div>
  );
}
