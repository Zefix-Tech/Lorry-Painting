import "./globals.css";
import "./components.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Loki Lorry Painting | Professional Heavy Vehicle Painting",
  description: "Premium lorry and heavy vehicle painting services. Professional finish, guaranteed durability, and custom design options.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
