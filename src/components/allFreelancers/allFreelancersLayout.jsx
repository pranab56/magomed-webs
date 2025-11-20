"use client";
import React, { useState, useEffect } from "react";
import { Search, Briefcase, DollarSign } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Image from "next/image";
import { useAllFreelancersQuery } from "@/features/freelancer/freelancerApi";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";
import { useFollowRequestsMutation } from "@/features/freelancer/freelancerApi";
import { TbMapPin } from "react-icons/tb";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
const FreelancerCards = () => {
  const [particles, setParticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const t = useTranslations("allFreelancers");

  const { data, isLoading, isError, refetch } =
    useAllFreelancersQuery(searchTerm);
  const [followRequests, { isLoading: isFollowing }] =
    useFollowRequestsMutation();
  const router = useRouter();

  let currentUserID;
  try {
    const userData = localStorage.getItem("user");
    if (userData) {
      // Try to parse as JSON first
      try {
        const parsedUser = JSON.parse(userData);
        currentUserID = parsedUser._id || parsedUser;
      } catch (e) {
        // If not JSON, use as string
        currentUserID = userData;
      }
    }
  } catch (error) {
    // console.error("Error getting user ID:", error);
  }

  useEffect(() => {
    refetch();
  }, []);

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    const newParticles = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 3,
      duration: Math.random() * 8 + 5,
      delay: Math.random() * 3,
    }));
    setParticles(newParticles);
  }, []);

  // Get freelancers data from API or fallback to empty array, excluding current user
  const allFreelancers = data?.data || [];
  const freelancers = allFreelancers.filter(
    (freelancer) => freelancer._id !== currentUserID
  );

  // Client-side filtering for better UX (filters by name, designation, skills, location)
  const filteredFreelancers = freelancers.filter((freelancer) => {
    if (!searchTerm.trim()) return true;

    const searchLower = searchTerm.toLowerCase();
    const fullName = freelancer.fullName?.toLowerCase() || "";
    const designation = freelancer.designation?.toLowerCase() || "";
    const location = freelancer.location?.toLowerCase() || "";
    const skills =
      freelancer.freelancerId?.skills
        ?.map((skill) => skill.skill?.toLowerCase())
        .join(" ") || "";

    return (
      fullName.includes(searchLower) ||
      designation.includes(searchLower) ||
      location.includes(searchLower) ||
      skills.includes(searchLower)
    );
  });

  const handleFollow = async (freelancerId) => {
    console.log("Follow freelancer:", freelancerId);
    try {
      const response = await followRequests({
        followerUserId: freelancerId,
      }).unwrap();
      toast.success(
        response?.data?.message || "Freelancer followed successfully!"
      );
    } catch (error) {
      // console.error("Failed to follow freelancer:", error);

      // Check if the error matches the specific message
      const errorMessage =
        error?.data?.message ||
        error?.data?.errorSources?.[0]?.message ||
        "Failed to follow freelancer. Please try again.";

      if (errorMessage === "You already sent follow Accepted") {
        toast.error("You already followed this Freelancer");
      } else {
        toast.error(errorMessage);
      }
    }
  };

  return (
    <div className="min-h-screen  relative overflow-hidden ">
      {/* Animated Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `radial-gradient(circle, rgba(56, 189, 248, 0.9), rgba(59, 130, 246, 0.8))`,
              animation: `smoothFloat ${particle.duration}s infinite ease-in-out ${particle.delay}s`,
              filter: "blur(1px)",
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes smoothFloat {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
          33% {
            transform: translate(30px, -40px) scale(1.2);
            opacity: 0.5;
          }
          66% {
            transform: translate(-20px, -80px) scale(0.8);
            opacity: 0.4;
          }
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.3;
          }
        }

        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
        }
      `}</style>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 2xl:px-16 py-4 sm:py-6 lg:py-8 min-h-screen">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            {t("title")}
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            {t("description")}
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6 sm:mb-8 relative">
          <Search
            className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10"
            size={18}
          />
          <Input
            type="text"
            placeholder={t("search")}
            className="pl-10 sm:pl-12 py-4 sm:py-5 lg:py-6 bg-white/80 backdrop-blur-sm border-gray-200 text-sm sm:text-base"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12 sm:py-20">
            <div className="text-sm sm:text-base lg:text-lg text-gray-600 text-center px-4">
              {t("loadingText")}
            </div>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="flex justify-center items-center py-12 sm:py-20">
            <div className="text-sm sm:text-base lg:text-lg text-red-600 text-center px-4">
              {t("errorText")}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && filteredFreelancers.length === 0 && (
          <div className="flex justify-center items-center py-12 sm:py-20">
            <div className="text-sm sm:text-base lg:text-lg text-gray-600 text-center px-4">
              {searchTerm.trim()
                ? `${t("noFreelancersFound")} "${searchTerm}"`
                : t("noFreelancersFound")}
            </div>
          </div>
        )}

        {/* Freelancer Cards Grid */}
        {!isLoading && !isError && filteredFreelancers.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
            {filteredFreelancers.map((freelancer) => (
              <Card
                key={freelancer._id}
                className="card-hover overflow-hidden bg-white/90 backdrop-blur-sm border-gray-200 p-0"
              >
                {/* Cover Photo */}
                <div className="relative h-[160px] sm:h-[180px] lg:h-[200px] overflow-hidden">
                  <Image
                    src={
                      freelancer.coverPhoto
                        ? getImageUrl(freelancer.coverPhoto)
                        : "/services/service_1.png"
                    }
                    width={400}
                    height={200}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Profile Photo - Overlapping Cover */}
                <div className="relative px-4 sm:px-5 lg:px-6 -mt-16 sm:-mt-[72px] lg:-mt-20 mb-2">
                  <Avatar className="w-20 h-20 lg:w-24 lg:h-24 border-2 sm:border-4 border-white shadow-lg">
                    <AvatarImage
                      src={
                        freelancer.profile
                          ? getImageUrl(freelancer.profile)
                          : "/client/profile/client.png"
                      }
                      alt={freelancer.fullName}
                    />
                    <AvatarFallback className="text-sm sm:text-base">
                      {freelancer.fullName
                        ?.split(" ")
                        .map((n) => n[0])
                        .join("") || "U"}
                    </AvatarFallback>
                  </Avatar>
                </div>

                <CardContent className="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6">
                  {/* Name and Designation */}
                  <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 truncate">
                        {freelancer.fullName || "Unknown"}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm truncate">
                        {freelancer.designation || "Freelancer"}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {freelancer.location && (
                          <span className="flex items-center gap-1">
                            <TbMapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                            <span className="truncate">
                              {freelancer.location}
                            </span>
                          </span>
                        )}
                      </p>
                    </div>
                    <Button
                      className="button-gradient text-white text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 flex-shrink-0"
                      onClick={() => handleFollow(freelancer._id)}
                      disabled={isFollowing}
                    >
                      {t("follow")}
                    </Button>
                  </div>

                  {/* Skills */}
                  <div className="mb-3 sm:mb-4">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {freelancer.freelancerId?.skills
                        ?.slice(0, 4)
                        .map((skillObj, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="bg-sky-50 text-sky-700 border-sky-200 text-[10px] sm:text-xs px-2 py-0.5"
                          >
                            {skillObj.skill}
                          </Badge>
                        ))}
                      {freelancer.freelancerId?.skills?.length > 4 && (
                        <Badge
                          variant="outline"
                          className="bg-gray-50 text-gray-600 border-gray-200 text-[10px] sm:text-xs px-2 py-0.5"
                        >
                          +{freelancer.freelancerId.skills.length - 4} more
                        </Badge>
                      )}
                      {(!freelancer.freelancerId?.skills ||
                        freelancer.freelancerId.skills.length === 0) && (
                        <Badge
                          variant="outline"
                          className="bg-gray-50 text-gray-600 border-gray-200 text-[10px] sm:text-xs px-2 py-0.5"
                        >
                          No skills listed
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-3 sm:mb-4 pb-3 sm:pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-x-1.5 sm:gap-x-2 text-gray-600">
                      <Briefcase
                        size={16}
                        className="sm:w-[18px] sm:h-[18px] text-sky-500 flex-shrink-0"
                      />
                      <p className="text-[10px] sm:text-xs text-gray-500">
                        {t("completedJobs")}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold">
                        {freelancer.jobsDone || 0}
                      </p>
                    </div>
                    <div className="flex items-center gap-x-1.5 sm:gap-x-2 text-gray-900">
                      <p className="text-[10px] sm:text-xs text-gray-500">
                        {t("dailyRate")}
                      </p>
                      <p className="text-xs sm:text-sm font-bold">
                        ${freelancer.dailyRate || 0}/day
                      </p>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="mb-3 sm:mb-4 text-[10px] sm:text-xs text-gray-500">
                    <div className="flex flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                      <span className="truncate">
                        {t("experience")}:{" "}
                        {freelancer.yearsOfExperience || "Not specified"}
                      </span>
                      <span
                        className={`px-2 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs whitespace-nowrap flex-shrink-0 ${
                          freelancer.isVarified === "varified"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {freelancer.isVarified === "varified"
                          ? `${t("verified")} ✓`
                          : "⏳ Pending"}
                      </span>
                    </div>
                  </div>

                  {/* View Profile Button */}
                  <Button
                    className="w-full button-gradient text-white text-xs sm:text-sm py-2 sm:py-2.5"
                    onClick={() =>
                      router.push(`/profile/view-public/${freelancer._id}`)
                    }
                  >
                    {t("viewProfile")}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FreelancerCards;
