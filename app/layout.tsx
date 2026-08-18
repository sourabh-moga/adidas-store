import './globals.css';
import { CartProvider } from './context/CardContext';
import NavbarCart from './components/NavbarCart';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#070b19] text-white">
        <CartProvider>
          <NavbarCart />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}