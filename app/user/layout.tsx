import Sidebar from '@/components/Sidebar';

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row">
      <div>
        <Sidebar />
      </div>
      <div className="mt-16 md:mt-0 w-full">
        {children}
      </div>
    </div>
  );
}
