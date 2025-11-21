import "./globals.css";

export const metadata = { 
  title: "InfraRED",
  description: "U have home, i have infra"
};

export default function RootLayout({ children }) {
  return <html><body>{children}</body></html>;
}