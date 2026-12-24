import "./globals.css";

export const metadata = {
  title: "Sai Srikanth & Sunayana | Wedding Invitation",
  description: "Join us to celebrate the wedding of Sai Srikanth and Sunayana on January 2, 2027.",
  verification: {
    google: "NRYfxebAeiv6cFQMMvJhYuWa_F_DYRWNxr32qXiQUjk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Great+Vibes&family=Geist:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
