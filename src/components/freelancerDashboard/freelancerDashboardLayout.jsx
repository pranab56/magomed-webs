"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useAllFollowAcceptedQuery,
  useAllFollowPendingQuery,
  useFollowBackMutation,
  useGetAppliedJobsQuery,
  useGetAppliedTendersQuery,
} from "@/features/freelancer/freelancerApi";
import { useTranslations } from 'next-intl';
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AppliedJobsTender from "./appliedJobsTender";

function FreelancerDashboardLayout() {
  const currentUser = localStorage.getItem("role");
  const translate = useTranslations("freelancherDashboard");
  const userType = currentUser;
  const [selectedCategory, setSelectedCategory] = useState("jobs");
  const [selectedTab, setSelectedTab] = useState("applied");
  const router = useRouter();
  const { data: appliedJobs } = useGetAppliedJobsQuery();
  const { data: appliedTenders } = useGetAppliedTendersQuery();

  const { data: allFollowPending } = useAllFollowPendingQuery();
  const { data: allFollowAccepted } = useAllFollowAcceptedQuery();

  // Handle tab selection when category changes
  useEffect(() => {
    if (selectedCategory === "follows") {
      const validFollowTabs = ["follow-requests", "followers"];
      if (!validFollowTabs.includes(selectedTab)) {
        setSelectedTab("follow-requests");
      }
    }
  }, [selectedCategory, selectedTab]);

  if (userType !== "freelancer") {
    return <div>You are not authorized to access this page</div>;
  }

  return (
    <div className="max-w-7xl mx-auto py-6 ">
      <div className="animate-fade-in-up flex gap-x-6">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          translate={translate}
        />
        <MainContent
          selectedCategory={selectedCategory}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          appliedJobs={appliedJobs}
          appliedTenders={appliedTenders}
          allFollowPending={allFollowPending}
          allFollowAccepted={allFollowAccepted}
          translate={translate}
        />
      </div>
    </div>
  );
}

export default FreelancerDashboardLayout;

const Sidebar = ({ selectedCategory, setSelectedCategory, translate }) => {
  return (
    <div className="w-1/4 ">
      <Card>
        <CardContent>
          <ul className="space-y-3">
            <li
              className={`text-lg font-medium cursor-pointer rounded-lg p-1 hover:ml-1 transition-all ${selectedCategory === "jobs"
                ? "gradient bg-primary/10 border-l-4 border-primary"
                : "text-muted-foreground hover:text-foreground"
                }`}
              onClick={() => setSelectedCategory("jobs")}
            >
              {translate("sidebar.jobs")}
            </li>
            <li
              className={`text-lg font-medium cursor-pointer rounded-lg p-1 hover:ml-1 transition-all ${selectedCategory === "tenders"
                ? "gradient bg-primary/10 border-l-4 border-primary"
                : "text-muted-foreground hover:text-foreground"
                }`}
              onClick={() => setSelectedCategory("tenders")}
            >
              {translate("sidebar.Tenders")}
            </li>
            <li
              className={`text-lg font-medium cursor-pointer rounded-lg p-1 hover:ml-1 transition-all ${selectedCategory === "follows"
                ? "gradient bg-primary/10 border-l-4 border-primary"
                : "text-muted-foreground hover:text-foreground"
                }`}
              onClick={() => setSelectedCategory("follows")}
            >
              {translate("sidebar.Follows")}
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

const MainContent = ({
  selectedCategory,
  selectedTab,
  setSelectedTab,
  appliedJobs,
  appliedTenders,
  allFollowPending,
  allFollowAccepted,
  translate,
}) => {
  // Handle follows category differently
  if (selectedCategory === "follows") {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList>
                <TabsTrigger value="follow-requests">
                  {translate("Follows.tabs.FollowRequests")}
                </TabsTrigger>
                <TabsTrigger value="followers">
                  {translate("Follows.tabs.Followers")}
                </TabsTrigger>
              </TabsList>
              <TabsContent value="follow-requests" className="mt-4">
                <FollowRequestsContent
                  followRequests={allFollowPending}
                  translate={translate}
                />
              </TabsContent>
              <TabsContent value="followers" className="mt-4">
                <FollowersContent
                  followers={allFollowAccepted}
                  translate={translate}
                />
              </TabsContent>
            </Tabs>
          </CardTitle>
        </CardHeader>
      </Card>
    );
  }

  // Get current data based on selected category
  const currentData =
    selectedCategory === "jobs" ? appliedJobs : appliedTenders;

  // Calculate counts for each status
  const getCounts = () => {
    if (!currentData?.data) return { applied: 0, shortlisted: 0, current: 0 };

    const data = currentData.data;
    return {
      applied: data.filter((item) => item.status === "pending").length,
      shortlisted: data.filter((item) => item.status === "shortlist").length,
      current: data.filter((item) => item.status === "accepted").length,
    };
  };

  const counts = getCounts();

  // If current tab is selected but has no data, switch to applied tab
  React.useEffect(() => {
    if (selectedTab === "current" && counts.current === 0) {
      setSelectedTab("applied");
    }
  }, [selectedTab, counts.current, setSelectedTab]);

  const getTabLabels = () => {
    if (selectedCategory === "jobs") {
      return {
        applied: `${translate("jobs.tabs.AppliedJobs")} (${counts.applied})`,
        shortlisted: `${translate("jobs.tabs.shortlisted")} (${counts.shortlisted})`,
        current: `${translate("jobs.tabs.CurrentJobs")} (${counts.current})`,
      };
    } else {
      return {
        applied: `${translate("Tenders.tabs.AppliedTenders")} (${counts.applied})`,
        shortlisted: `${translate("Tenders.tabs.shortlistedTenders")} (${counts.shortlisted})`,
        current: `${translate("Tenders.tabs.CurrentTenders")} (${counts.current})`,
      };
    }
  };

  const tabLabels = getTabLabels();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList>
              <TabsTrigger value="applied">{tabLabels.applied}</TabsTrigger>
              <TabsTrigger value="shortlisted">
                {tabLabels.shortlisted}
              </TabsTrigger>
              {counts.current > 0 && (
                <TabsTrigger value="current" className="button-gradient">
                  {tabLabels.current}
                </TabsTrigger>
              )}
            </TabsList>
            <TabsContent value="applied" className="mt-4">
              <AppliedJobsTender
                category={selectedCategory}
                type="applied"
                translate={translate}
              />
            </TabsContent>
            <TabsContent value="shortlisted" className="mt-4">
              <AppliedJobsTender
                category={selectedCategory}
                type="shortlisted"
                translate={translate}
              />
            </TabsContent>
            {counts.current > 0 && (
              <TabsContent value="current" className="mt-4">
                <AppliedJobsTender
                  category={selectedCategory}
                  type="current"
                  translate={translate}
                />
              </TabsContent>
            )}
          </Tabs>
        </CardTitle>
      </CardHeader>
    </Card>
  );
};

// Follow Requests Content Component
const FollowRequestsContent = ({ followRequests, translate }) => {
  // Get follow requests data from API
  const requests = followRequests?.data || [];

  console.log("followRequests //////////////////////////", requests);

  const [followBack, { isLoading: isFollowing }] = useFollowBackMutation();
  const handleAccept = async (id) => {
    try {
      const response = await followBack(id).unwrap();
      toast.success(response?.data?.message || "Follow back successfully!");
    } catch (error) {
      console.error("Failed to follow back:", error);
      toast.error("Failed to follow back. Please try again.");
    }
  };

  return (
    <div className="space-y-4">
      {requests.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No follow requests at the moment</p>
        </div>
      ) : (
        requests.map((request) => (
          <div
            key={request._id}
            className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-600 font-semibold">
                  {request.userId?.slice(-2) || "U"}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  User ID: {request.userId?.slice(0, 3)}...
                  {request.userId?.slice(-3)}
                </h3>
                <p className="text-sm text-gray-600">
                  Status: {request.status}
                </p>
                <p className="text-xs text-gray-500">
                  Requested {new Date(request.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => handleAccept(request._id)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer transition-colors"
              >
                {translate("Follows.buttonOne")}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

// Followers Content Component
const FollowersContent = ({ followers, translate }) => {
  const router = useRouter();
  // Get followers data from API
  const followersList = followers?.data || [];

  const handleSendMessage = (id) => {
    router.push(`/chat`);
  };

  return (
    <div className="space-y-4">
      {followersList.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No followers yet</p>
        </div>
      ) : (
        followersList.map((follower) => (
          <div
            key={follower._id}
            className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-600 font-semibold">
                  {follower.userId?.slice(-2) || "U"}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  User ID: {follower.userId?.slice(0, 3)}...
                  {follower.userId?.slice(-3)}
                </h3>
                <p className="text-sm text-gray-600">
                  Status: {follower.status}
                </p>
                <p className="text-xs text-gray-500">
                  Following since{" "}
                  {new Date(follower.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() =>
                  window.open(
                    `/profile/view-public/${follower.userId}`,
                    "_blank"
                  )
                }
                className="px-4 py-2 button-gradient transition-colors cursor-pointer"
              >
                View Profile
              </button>
              <button
                onClick={() => handleSendMessage(follower._id)}
                className="px-4 py-2 button-gradient transition-colors cursor-pointer"
              >
                {translate("jobs.buttonTwo")}
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};