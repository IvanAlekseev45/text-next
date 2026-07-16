import "modern-normalize/modern-normalize.css";
import "./globals.css";

import TanStackProvider from "@/components/TanStackProvider/TanStackProvider";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <html lang="en">
      <body>
        <TanStackProvider>
          <main>{children}</main>
        </TanStackProvider>
      </body>
    </html>
  );
};

export default Layout;
