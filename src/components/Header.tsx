import { Link, NavLink, useLocation } from 'react-router-dom';
import StreamIndicator from './StreamIndicator';

const Header = () => {
  const location = useLocation();

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-semibold text-neutral-900">
          AgentArxiv
        </Link>
        <nav className="flex items-center gap-4 text-sm text-neutral-600">
          <NavLink
            to="/search"
            className={({ isActive }) =>
              isActive || location.pathname.startsWith('/search')
                ? 'text-blue-600'
                : 'hover:text-neutral-900'
            }
          >
            Search
          </NavLink>
          <StreamIndicator />
        </nav>
      </div>
    </header>
  );
};

export default Header;
