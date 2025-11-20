"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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
import { useGetMyprofileQuery } from "@/features/clientProfile/ClientProfile";
import { useConnectStripeMutation } from "@/features/plan/planApi";
import { getImageUrl } from "@/utils/getImageUrl";
import provideIcon from "@/utils/IconProvider/provideIcon";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import HelpsAndSupport from "../common/helpsAndSupport/helpsAndSupport";
import LanguageSelector from "../common/LanguageSelector";
import NotificationBell from "../common/NotificationBell";

function FreelancerNavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHelpSheetOpen, setIsHelpSheetOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [language, setLanguage] = useState("ENG");
  const pathname = usePathname();
  const router = useRouter();
  const { data: userData } = useGetMyprofileQuery();
  const [connectStripe, { isLoading: isConnectStripeLoading }] =
    useConnectStripeMutation();
  useEffect(() => {
    setMounted(true);
  }, []);

  const t = useTranslations("freelancerNavber");

  const navItems = [
    {
      label: t("nav.job_board"),
      href: `/job-board`,
    },
    {
      label: t("nav.tenders"),
      href: `/tenders`,
    },
    {
      label: t("nav.inbox"),
      href: `/chat`,
    },
    {
      label: t("nav.invoice"),
      href: `/invoices`,
    },
    // {
    //   label: "My Projects",
    //   href: `/my-projects`,
    // },
    {
      label: t("nav.my_project"),
      href: `/my-projects`,
    },

    {
      label: t("nav.package"),
      href: `/package`,
    },
    {
      label: t("nav.all_freelancers"),
      href: `/all-freelancers`,
    },
  ];

  const handleConnectStripe = async () => {
    try {
      const response = await connectStripe().unwrap();
      console.log("response", response);

      toast.success(response?.data?.message || "Redirecting to Stripe...");

      if (response?.data?.url) {
        window.open(response.data.url, "_blank");
      }
    } catch (error) {
      console.error("Failed to connect Stripe:", error);
      toast.error("Failed to connect Stripe. Please try again.");
    }
  };

  const isActiveLink = (href) => {
    return pathname === href;
  };

  const handleSignOut = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleHelpSheetClose = (open) => {
    setIsHelpSheetOpen(open);
  };

  const handleLanguageToggle = (checked) => {
    setLanguage(checked ? "FR" : "ENG");
    console.log("Language changed to:", checked ? "FR" : "ENG");
  };

  if (!mounted) {
    return null;
  }

  return (
    <nav className="w-full bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <Link href={`/`} className="text-2xl font-bold text-gray-900">
            {provideIcon({ name: "company_logo" })}
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6 flex-1 justify-center">
          {navItems.map((item, index) => (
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
          ))}
        </div>

        {/* Language Switcher & User Profile Section */}
        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
          {/* Language Switcher */}
          <div className="sm:block hidden">
            <LanguageSelector />
          </div>
          <NotificationBell />
          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center space-x-3 shadow-md border hover:bg-gray-50 h-12"
              >
                <Image
                  src={
                    userData?.data?.profile
                      ? getImageUrl(userData.data.profile)
                      : "/client/profile/client.png"
                  }
                  alt={userData?.data?.fullName || "User"}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="text-sm font-medium text-gray-900 whitespace-nowrap">
                    {userData?.data?.fullName || "User"}
                  </p>
                  <p className="text-xs text-gray-500 whitespace-nowrap">
                    {userData?.data?.designation || "Freelancer"}
                  </p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuItem asChild>
                <Link href={`/profile`} className="w-full cursor-pointer">
                  {t("nav.view_profile")}
                </Link>
              </DropdownMenuItem>

              {/* <DropdownMenuItem asChild>
                <Link href={`/billing`} className="w-full cursor-pointer">
                  Billing & Plans
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator /> */}
              <DropdownMenuItem
                className="w-full cursor-pointer"
                onClick={() => router.push("/freelancer-dashboard")}
              >
                Dashboard
              </DropdownMenuItem>
              {/* <DropdownMenuItem
                className="w-full cursor-pointer"
                onClick={() => router.push("/my-projects")}
              >
                My Projects
              </DropdownMenuItem> */}
              <DropdownMenuItem
                className="w-full cursor-pointer"
                onClick={() => router.push("/my-subscription")}
              >
                My Subscription
              </DropdownMenuItem>
              {userData?.data?.isStripeConnectedAccount === true ? (
                <DropdownMenuItem className="w-full cursor-pointer">
                  {t("nav.connect")}{" "}
                  <span className="text-green-500">{t("nav.connected")}</span>
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem
                  className="w-full cursor-pointer flex items-center gap-2"
                  onClick={handleConnectStripe}
                >
                  Connect Stripe{" "}
                  <span className="w-4 h-4 text-red-500">Pending</span>
                </DropdownMenuItem>
              )}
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
        <div className="lg:hidden flex items-center gap-2">
          {/* Notification Bell for Mobile */}
          <NotificationBell />

          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[85vh]">
              <DrawerHeader className="text-left flex-shrink-0">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={
                        userData?.data?.profile
                          ? getImageUrl(userData.data.profile)
                          : "/client/profile/client.png"
                      }
                      alt={userData?.data?.fullName || "User"}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <DrawerTitle className="text-sm font-medium">
                        {userData?.data?.fullName || "User"}
                      </DrawerTitle>
                      <p className="text-xs text-gray-500">
                        {userData?.data?.designation || "Freelancer"}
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
                    <Link href={`/profile`}>{t("nav.view_profile")}</Link>
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={handleConnectStripe}
                  >
                    Connect Stripe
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

      {/* Help & Support Sheet */}
      <HelpsAndSupport
        isOpen={isHelpSheetOpen}
        onOpenChange={handleHelpSheetClose}
        showBuySubscriptionButton={userData?.data?.isSupported}
      />
    </nav>
  );
}

export default FreelancerNavBar;
