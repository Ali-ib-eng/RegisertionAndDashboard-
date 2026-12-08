import { Outlet } from 'react-router-dom';
export default function AuthPage() {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <img src="./focalXlogo.png" alt="focalX" className="auth-logo" />
        <Outlet />
      </section>
    </main>
  );
}