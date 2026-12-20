import "./globals.css";

export const metadata = {
  title: "Sahal | MERN Stack Developer",
  description:
    "Portfolio of Sahal — MERN Stack Developer building modern, scalable web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
