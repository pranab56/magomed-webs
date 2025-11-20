'use client';

import { NextIntlClientProvider } from "next-intl";
import { Provider } from 'react-redux';
import { store } from '../utils/store';

export default function ClientProviders({ children, messages, locale }) {
  return (
    <Provider store={store}>
      <NextIntlClientProvider messages={messages} locale={locale} timeZone="UTC" now={new Date()}>
        {children}
      </NextIntlClientProvider>
    </Provider>
  );
}