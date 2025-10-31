import './globals.css';

export const metadata = {
  title: 'Smart Ways to Earn with Zero Capital',
  description: 'Actionable, ethical strategies to earn money quickly without upfront investment.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
