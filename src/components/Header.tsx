import Link from "next/link";

const Header = () => {
  return (
    // 'backdrop-blur-lg' でぼかし効果を追加し、背景色を半透明に
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-gray-900/30 backdrop-blur-lg">
      <div className="container mx-auto flex max-w-5xl items-center justify-between p-6 text-white">
        <Link href="/" className="text-2xl font-bold hover:text-cyan-300 transition-colors">
          MyPortfolio
        </Link>
        <nav>
          <ul className="flex items-center space-x-8">
            <li>
              <Link href="/#works" className="text-lg hover:text-cyan-300 transition-colors">
                Works
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-lg hover:text-cyan-300 transition-colors">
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