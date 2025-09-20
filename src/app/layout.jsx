import Navbar from './components/Navigation/Navbar';
import './globals.css';

export const metadata = {
  title: 'My Next.js App',
  description: 'Приложение с календарем и todo-list',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Navbar />
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}