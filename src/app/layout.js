import { getLocale, getMessages } from "next-intl/server";
import { Toaster } from 'react-hot-toast';
import ClientProviders from './ClientProviders';
import "./globals.css";



export default async function RootLayout({ children }) {
  const messages = await getMessages();
  const locale = await getLocale();

  return (
    <html lang="en">
      <body>
        <ClientProviders messages={messages} locale={locale}>
          {children}
          <Toaster />
        </ClientProviders>
      </body>
    </html>
  );
}
