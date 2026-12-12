import { Outlet } from 'react-router-dom';
import Header from './Header';

export function MainLayout() {
  return (
    <div className="app">
      <Header title="Forum" description="Розумні думки Ярослава" />
      <main className="app__main">
        <Outlet />
      </main>
    </div>
  );
}