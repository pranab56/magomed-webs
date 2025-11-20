import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Star, User, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PiBuildingApartment } from "react-icons/pi";
import { RiUser2Line } from "react-icons/ri";
const AccountTypeDialog = () => {
  const [selectedType, setSelectedType] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const route = useRouter();

  const handleAccountTypeSelect = (type) => {
    setSelectedType(type);
  };

  const handleGetStarted = () => {
    if (!selectedType) {
      return; // Don't proceed if no account type is selected
    }
    console.log("Selected account type:", selectedType);
    setIsOpen(false);

    // Check if we're on the client side before using localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("accountType", selectedType);
    }

    route.push(`/auth/sign-up?type=${selectedType}`);
  };

  const handleOpenChange = (open) => {
    // Only allow closing if an account type is selected
    if (!open && !selectedType) {
      return; // Prevent closing without selection
    }
    setIsOpen(open);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-md sm:max-w-2xl lg:max-w-3xl p-0 bg-white rounded-2xl sm:rounded-3xl border-0 shadow-2xl mx-auto my-4 sm:my-8 max-h-[90vh] overflow-y-auto">
        <div className="px-5 py-6 sm:px-8 sm:py-8">
          {/* Header with Avatar Icon */}
          <DialogHeader className="text-center space-y-3 sm:space-y-4 mb-5 sm:mb-8">
            <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>

            <div className="space-y-1.5 sm:space-y-2 mx-auto text-center">
              <DialogTitle className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 leading-tight">
                Select Your Account Type
              </DialogTitle>
              <p className="text-gray-600 text-xs sm:text-sm lg:text-base px-1 leading-relaxed">
                Choose the account that best fits your needs.
              </p>
            </div>
          </DialogHeader>

          {/* Account Type Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-5 sm:mb-8 max-w-5xl mx-auto">
            {/* Freelancer Option */}
            <div
              onClick={() => handleAccountTypeSelect("freelancer")}
              className={`relative p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md active:scale-[0.97] min-h-[140px] sm:min-h-[160px] flex flex-col justify-center ${
                selectedType === "freelancer"
                  ? "border-blue-500 bg-blue-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-center space-y-2.5 sm:space-y-3">
                <div className="mx-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0 bg-white">
                  <div className="relative">
                    <User className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-600 absolute -top-0.5 -right-0.5" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                    Freelancer
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed px-1">
                    Showcase your skills and find projects.
                  </p>
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedType === "freelancer" && (
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full"></div>
                </div>
              )}
            </div>

            {/* Client Option */}
            <div
              onClick={() => handleAccountTypeSelect("client")}
              className={`relative p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md active:scale-[0.97] min-h-[140px] sm:min-h-[160px] flex flex-col justify-center ${
                selectedType === "client"
                  ? "border-blue-500 bg-blue-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-center space-y-2.5 sm:space-y-3">
                <div className="mx-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0 bg-white">
                  <RiUser2Line className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                    Client
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed px-1">
                    Post jobs, tenders and hire freelancers.
                  </p>
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedType === "client" && (
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full"></div>
                </div>
              )}
            </div>
            <div
              onClick={() => handleAccountTypeSelect("company")}
              className={`relative p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl border-2 cursor-pointer transition-all duration-200 hover:shadow-md active:scale-[0.97] min-h-[140px] sm:min-h-[160px] flex flex-col justify-center ${
                selectedType === "company"
                  ? "border-blue-500 bg-blue-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-center space-y-2.5 sm:space-y-3">
                <div className="mx-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-gray-300 flex items-center justify-center flex-shrink-0 bg-white">
                  <PiBuildingApartment className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
                </div>

                <div className="space-y-1">
                  <h3 className="font-semibold text-sm sm:text-base text-gray-900">
                    Company
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed px-1">
                    Post jobs and hire freelancers.
                  </p>
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedType === "company" && (
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-5 h-5 sm:w-6 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-white rounded-full"></div>
                </div>
              )}
            </div>
          </div>

          {/* Get Started Button */}
          <Button
            onClick={handleGetStarted}
            disabled={!selectedType}
            className="w-full h-12 sm:h-14 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-base rounded-xl transition-all duration-200 active:scale-[0.97] shadow-md hover:shadow-lg disabled:shadow-none"
          >
            Get Started
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AccountTypeDialog;
