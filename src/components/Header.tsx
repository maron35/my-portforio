import Link from "next/link";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-gray-900/50 backdrop-blur-md">
      <div className="container mx-auto flex max-w-5xl items-center justify-between p-6">
        <Link href="/" className="text-2xl font-bold">
          MyPortfolio
        </Link>
        <nav>
          <ul className="flex items-center space-x-6">
            <li>
              <Link href="/#works" className="hover:text-cyan-400 transition-colors">
                Works
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-cyan-400 transition-colors">
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;