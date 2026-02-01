import { ReactNode } from 'react';
import Header from './Header';

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />
      <main className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;
