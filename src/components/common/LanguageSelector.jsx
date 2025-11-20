"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import ReactCountryFlag from "react-country-flag";

export default function LanguageSelector({ className = "" }) {
  const router = useRouter();
  const currentLocale = useLocale(); // Get current locale from next-intl
  const [isPending, startTransition] = useTransition();

  const handleLanguageChange = (newLocale) => {
    // 1. Set cookie (this is what your i18n config reads!)
    document.cookie = `MYNEXTAPP_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;

    // 2. Also update localStorage for backwards compatibility (optional)
    if (typeof window !== "undefined") {
      localStorage.setItem("locale", newLocale);
    }

    // 3. Refresh the router to apply new locale
    startTransition(() => {
      router.refresh();
    });
  };

  const getFlagAndLabel = (loc) => {
    if (loc === "en") {
      return { countryCode: "GB", label: "English" };
    } else if (loc === "fr") {
      return { countryCode: "FR", label: "Français" };
    }
    return { countryCode: "GB", label: "English" };
  };

  const current = getFlagAndLabel(currentLocale);

  return (
    <Select
      value={currentLocale}
      onValueChange={handleLanguageChange}
      disabled={isPending}
    >
      <SelectTrigger
        className={`w-[130px] cursor-pointer !h-10 ${className} ring-0 outline-none focus:border-none`}
      >
        <div className="flex items-center">
          <ReactCountryFlag
            countryCode={current.countryCode}
            svg
            className="mr-2"
            style={{ width: "18px", height: "18px" }}
          />
          <SelectValue>{current.label}</SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent className={"cursor-pointer"}>
        <SelectItem value="en">
          <div className="flex items-center">
            <ReactCountryFlag
              countryCode="GB"
              svg
              className="mr-2"
              style={{ width: "18px", height: "18px" }}
            />
            English
          </div>
        </SelectItem>
        <SelectItem value="fr">
          <div className="flex items-center">
            <ReactCountryFlag
              countryCode="FR"
              svg
              className="mr-2"
              style={{ width: "18px", height: "18px" }}
            />
            Français
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}