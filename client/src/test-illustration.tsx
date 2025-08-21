import { EmpoweredGirl } from '@/components/animations/empowerment-illustrations';

const TestIllustration = () => {
  return (
    <div className="p-8 bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-8">Test Animated Illustration</h1>
        <EmpoweredGirl className="w-64 h-64 mx-auto" />
        <p className="mt-4">If you see an animated girl with raised fist above, the illustrations are working!</p>
      </div>
    </div>
  );
};

export default TestIllustration;