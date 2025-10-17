export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-600 text-sm">
              © {currentYear} Your Name. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6">
            <a href="https://github.com/yourusername" className="text-gray-400 hover:text-gray-600">
              GitHub
            </a>
            <a href="https://linkedin.com/in/yourusername" className="text-gray-400 hover:text-gray-600">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}