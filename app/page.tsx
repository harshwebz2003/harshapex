import HomeV2 from '@/components/home/HomeV2';
import WhatsAppButton from '@/components/sections/WhatsAppButton';

export default function HomePage() {
  return (
    <main className="w-full max-w-full overflow-x-clip">
      <HomeV2 />
      <WhatsAppButton />
    </main>
  );
}
