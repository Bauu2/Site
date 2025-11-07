import { Code2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Code2 className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold">
              bau<span className="text-blue-500">.media</span>
            </span>
          </div>
          <p className="text-gray-400">
            &copy; 2024 bau.media. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
