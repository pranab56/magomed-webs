"use client";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import provideIcon from "@/utils/IconProvider/provideIcon";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useGetMyprofileQuery } from "../../../features/clientProfile/ClientProfile";
import { baseURL } from "../../../utils/BaseURL";
import LanguageSelector from "../../common/LanguageSelector";
import HelpsAndSupport from "@/components/common/helpsAndSupport/helpsAndSupport";
import NotificationBell from "@/components/common/NotificationBell";
// just test parpace

function ClientNavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isHelpSheetOpen, setIsHelpSheetOpen] = useState(false);

  const [language, setLanguage] = useState("ENG");
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("clientNavber");
  const { data } = useGetMyprofileQuery();

  // Navigation items - only client specific pages
  const navItems = [
    { label: t("nav.job_board"), href: `/job-board` },
    { label: t("nav.tender"), href: `/tenders` },
    { label: t("nav.my_project"), href: `/my-projects` },
    { label: t("nav.invoice"), href: `/invoices` },
    { label: t("nav.inbox"), href: `/chat` },
    { label: t("nav.my_subscription"), href: `/my-subscription` },
    { label: t("nav.package"), href: `/package` },
  ];

  // Helper function to determine if link is active
  const isActiveLink = (href) => {
    return pathname === href;
  };

  const handleSignOut = () => {
    localStorage.clear();
    router.push("/auth/login");
  };

  const handleLanguageToggle = (checked) => {
    setLanguage(checked ? "FR" : "ENG");
  };
  const handleHelpSheetClose = (open) => {
    setIsHelpSheetOpen(open);
  };
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <nav className="w-full bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <Link href={`/`}>{provideIcon({ name: "company_logo" })}</Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 flex-1 justify-center">
          {navItems.map((item, index) => {
            return (
              <Link
                key={index}
                href={item.href}
                className={`font-medium transition-colors whitespace-nowrap text-sm xl:text-base ${
                  isActiveLink(item.href)
                    ? "text-blue-600 hover:text-blue-700"
                    : "text-gray-700 hover:text-gray-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        {/* Language Switcher & User Profile Section */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          <div className="sm:block hidden">
            <LanguageSelector />
          </div>
          <NotificationBell />
          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="h-12">
              <Button
                variant="ghost"
                className="flex items-center space-x-3 shadow-md rounded-full border hover:bg-gray-50 h-12"
              >
                <Image
                  src={baseURL + "/" + data?.data?.profile}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                  alt={"Profile"}
                />
                <div className="text-left">
                  <p className="text-sm font-medium text-[#012A8B] whitespace-nowrap">
                    {data?.data?.fullName}
                  </p>
                  <p className="text-xs text-[#012A8B] whitespace-nowrap">
                    {data?.data?.role}
                  </p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <Link
                  href={`/profile-client`}
                  className="w-full cursor-pointer"
                >
                  {t("nav.view_profile")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={(e) => {
                  e.preventDefault();
                  setIsHelpSheetOpen(true);
                }}
                className="cursor-pointer"
              >
                {t("nav.help&support")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600 cursor-pointer"
                onClick={handleSignOut}
              >
                {t("nav.signOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden">
          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader className="text-left">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={baseURL + "/" + data?.data?.profile}
                      alt={data?.data?.fullName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <DrawerTitle className="text-sm font-medium">
                        {data?.data?.fullName}
                      </DrawerTitle>
                      <p className="text-xs text-gray-500">
                        {data?.data?.role}
                      </p>
                    </div>
                  </div>
                  <DrawerClose asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                    </Button>
                  </DrawerClose>
                </div>
              </DrawerHeader>
              <div className="px-6 pb-6 space-y-2">
                {/* Language Switcher Mobile */}
                <div className="flex items-center justify-between px-4 py-3 border rounded-lg bg-gray-50 mb-4">
                  <span className="text-sm font-medium">Language</span>
                  <div className="flex items-center gap-2">
                    <Label
                      htmlFor="language-switch-mobile"
                      className={`text-sm font-medium cursor-pointer ${
                        language === "ENG" ? "text-blue-600" : "text-gray-500"
                      }`}
                    >
                      ENG
                    </Label>
                    <Switch
                      id="language-switch-mobile"
                      checked={language === "FR"}
                      onCheckedChange={handleLanguageToggle}
                    />
                    <Label
                      htmlFor="language-switch-mobile"
                      className={`text-sm font-medium cursor-pointer ${
                        language === "FR" ? "text-blue-600" : "text-gray-500"
                      }`}
                    >
                      FR
                    </Label>
                  </div>
                </div>

                {/* Mobile Navigation */}
                {navItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className={`w-full justify-start ${
                      isActiveLink(item.href) ? "bg-blue-50 text-blue-600" : ""
                    }`}
                    asChild
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </Button>
                ))}

                {/* Mobile User Actions */}
                <div className="pt-4 border-t space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    asChild
                  >
                    <Link href={`/client-profile-private/1`}>
                      {t("nav.view_profile")}
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => {
                      setIsHelpSheetOpen(true);
                      setIsOpen(false);
                    }}
                  >
                    {t("nav.help&support")}
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-red-600"
                    onClick={handleSignOut}
                  >
                    {t("nav.signOut")}
                  </Button>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
      {/* {console.log(
        "userData?.data?.isSupported //////////////////////////",
        userData?.data?.isSupported
      )} */}
      {/* Help & Support Sheet */}
      <HelpsAndSupport
        isOpen={isHelpSheetOpen}
        onOpenChange={handleHelpSheetClose}
        showBuySubscriptionButton={data?.data?.isSupported}
      />
    </nav>
  );
}

export default ClientNavBar;
