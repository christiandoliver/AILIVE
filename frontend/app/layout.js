import './globals.css';

export const metadata = {
  title: 'AILIVE',
  description: 'A multi-device streaming experience for phones, TVs, and desktops.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
