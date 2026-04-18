import './globals.css';

// Minimal root layout — html/body are provided by app/[locale]/layout.tsx
// which has access to the locale segment for lang/dir attributes.
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children as React.ReactElement;
}

