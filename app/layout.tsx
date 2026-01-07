import "./globals.css";

export const metadata = {
  title: "Apple",
  description: "Apple Clone Website built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </head>
      <body className="font-sans bg-black text-white">
        {children}
      </body>
    </html>
  );
}
