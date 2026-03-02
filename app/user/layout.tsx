import Sidebar from '@/components/Sidebar';

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
		<div className="min-h-screen bg-[#fafafa]">
			<Sidebar />
			<div className="lg:ml-64 mt-8 md:mt-0">{children}</div>
		</div>
	)
}
