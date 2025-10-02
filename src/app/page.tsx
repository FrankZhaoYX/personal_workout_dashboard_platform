import Button from '@/components/ui/Button';
import { APP_NAME } from '@/constants';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">{APP_NAME}</h1>
        <p className="text-gray-600 mb-8">
          Welcome to your modern Next.js application
        </p>
        <Button variant="primary">Get Started</Button>
      </div>
    </main>
  );
}