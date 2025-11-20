"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"; // Import Shadcn Dialog
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation"; // Import useRouter for navigation
import { useEffect, useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { useMySubcriptionQuery } from "../../features/subcription/subcriptionApi";
import {
  useGetAllTenderByClientQuery,
  useGetAllTenderQuery,
} from "../../features/tender/tenderApi";
import SideBar from "../common/SideBar";
import Banner from "../common/banner/Banner";
import Heading from "../common/heading/Heading";
import MainContent from "../common/maincontent/MainContent";
import { Button } from "../ui/button"; // Import Shadcn Button
import { Input } from "../ui/input";

// Client-side component to determine user type
const TenderLayoutContent = () => {
  const [userType, setUserType] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isBuyPlanModalOpen, setIsBuyPlanModalOpen] = useState(false);

  const t = useTranslations("tender");
  const translate = useTranslations("FreelancherTender");

  const router = useRouter(); // Initialize router for navigation

  // RTK Query hook for subscription data
  const { data: subscriptionData } = useMySubcriptionQuery();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentUser = localStorage.getItem("role");
      setUserType(currentUser);
    }
  }, []);

  // Construct query parameters
  const serviceTypeName =
    selectedServices.length > 0 ? selectedServices.join(",") : "";
  const categoryName =
    selectedCategories.length > 0 ? selectedCategories.join(",") : "";

  // RTK Query hooks — conditional based on user type (omitted for brevity)
  const clientQuery = useGetAllTenderByClientQuery(
    {
      categoryName: categoryName || "",
      serviceTypeName: serviceTypeName || "",
      searchTerm: searchTerm || "",
    },
    {
      skip: userType !== "client",
    }
  );

  const freelancerQuery = useGetAllTenderQuery(
    {
      categoryName: categoryName || "",
      serviceTypeName: serviceTypeName || "",
      searchTerm: searchTerm || "",
    },
    {
      skip: userType !== "freelancer",
    }
  );

  // Use the appropriate query result based on user type
  const { data, isLoading, isError, refetch } =
    userType === "client" ? clientQuery : freelancerQuery;

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // 2. New Handler for "Post Your Tender" button click
  const handlePostTenderClick = (e) => {
    // Prevent the default link navigation if it was a link
    e.preventDefault();

    // Check if subscription data is available and the length is 0
    if (subscriptionData?.data && subscriptionData.data.length === 0) {
      // Open the modal
      setIsBuyPlanModalOpen(true);
    } else {
      // Navigate to the tender creation page
      router.push("/create-tender-client");
    }
  };

  // Handler for the "Buy Plan" button inside the modal
  const handleBuyPlanNavigation = () => {
    setIsBuyPlanModalOpen(false); // Close modal
    router.push("/package"); // Navigate to the package page
  };

  const setTenderBannerFreelancer = {
    src: "/jobtender/tnder_banner.png",
    header: translate("title"),
    text: translate("description"),
    buttonName: "",
    // Remove buttonLink for freelancer
  };

  const setTenderBannerClient = {
    src: "/jobtender/tnder_banner.png",
    header: t("title"),
    text: t("description"),
    buttonName: t("button"),
    // IMPORTANT: Set buttonLink to null or empty string so Banner uses onButtonClick
    buttonLink: null,
  };

  const currentBanner =
    userType === "client" ? setTenderBannerClient : setTenderBannerFreelancer;

  // Show loading state while userType is being determined
  if (userType === null) {
    return (
      <div className="max-w-7xl py-6 mx-auto">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-10 2xl:px-16">
      {/* The "Buy Plan" Modal */}
      <Dialog open={isBuyPlanModalOpen} onOpenChange={setIsBuyPlanModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Buy Plan</DialogTitle>
            <DialogDescription className="text-gray-600 pt-2">
              You need an active subscription to post a new tender.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4">
            <Button
              className="button-gradient w-full"
              onClick={handleBuyPlanNavigation}
            >
              Buy Plan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="animate-fade-in-up">
        <Banner
          src={currentBanner.src}
          header={currentBanner.header}
          text={currentBanner.text}
          buttonName={userType === "client" ? currentBanner.buttonName : ""}
          // Pass buttonLink ONLY if it should navigate directly (freelancer case, which is empty here)
          buttonLink={userType === "client" ? currentBanner.buttonLink : ""}
          // 3. Pass the new handler function for client's button
          onButtonClick={
            userType === "client" ? handlePostTenderClick : undefined
          }
        />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 px-4 md:px-6 lg:px-10 2xl:px-0 w-full">
          <Heading
            heading={t("viewJobs.title")}
            subheading={t("viewJobs.description")}
          />
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full md:w-auto">
            <div className="relative w-full sm:w-64 md:w-72">
              <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
              <Input
                type="text"
                placeholder={t("viewJobs.search")}
                className="pl-9 pr-3 w-full"
                onChange={handleSearchChange}
              />
            </div>
          </div>
        </div>
        <div className="flex mt-10 px-4 sm:px-6 lg:px-10 2xl:px-0">
          <SideBar
            selectedServices={selectedServices}
            setSelectedServices={setSelectedServices}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
          />
          <MainContent
            jobs={data?.data || []}
            isLoading={isLoading}
            isError={isError}
            type="tender"
          />
        </div>
      </div>
    </div>
  );
};

function TenderLayout() {
  return <TenderLayoutContent />;
}

export default TenderLayout;
