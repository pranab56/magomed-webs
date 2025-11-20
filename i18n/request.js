import { getRequestConfig } from "next-intl/server";
import { cookies } from 'next/headers';

// Supported locales
const supportedLocales = ['en', 'fr'];

export default getRequestConfig(async () => {
  const cookieLocale = (await cookies()).get("MYNEXTAPP_LOCALE")?.value || "en"
  // Validate and fallback to 'en' if locale is not supported
  const locale = supportedLocales.includes(cookieLocale) ? cookieLocale : "en";
  
  let messages;
  try {
    messages = (await import(`../messages/${locale}.json`)).default;
  } catch (error) {
    // Fallback to English if locale file doesn't exist
    console.warn(`Locale file for '${locale}' not found, falling back to 'en'`);
    messages = (await import(`../messages/en.json`)).default;
  }
  
  return {
    locale,
    messages,
    timeZone: "UTC", // This is already set correctly
    now: new Date(),
    defaultTranslationValues: {
      // Optional: Add default translation values if needed
      timeZone: "UTC" // Ensure timeZone is also set here
    }
  }
})