"use client";
import { useEffect, useState } from "react";
import { useTranslations } from 'use-intl';
import Banner from "../common/banner/Banner";
import Heading from "../common/heading/Heading";
import ContactForm from "./ContactForm";

function ContactUs() {
  const [isClient, setIsClient] = useState(false);
  const t = useTranslations("contact");

  // Only render on client side to prevent hydration issues
  useEffect(() => {
    setIsClient(true);
  }, []);

  const contactUsBanner = {
    src: "/contact/contact_1.png",
    header: t("hero_section.title"),
    text: t("hero_section.description"),
  };

  // Show loading state on server, content on client
  if (!isClient) {
    return (
      <div className="max-w-7xl mx-auto">
        {/* Loading skeleton for banner */}
        <div className="animate-pulse">
          <div className="relative h-64 bg-gray-300 rounded-lg mb-8"></div>
        </div>

        {/* Loading skeleton for heading and form */}
        <div className="px-4 sm:px-6 2xl:px-0">
          <div className="animate-pulse space-y-6 mb-10">
            <div className="h-12 bg-gray-300 rounded max-w-md"></div>
            <div className="h-20 bg-gray-300 rounded max-w-2xl"></div>
          </div>

          {/* Form skeleton */}
          <div className="max-w-7xl mx-auto my-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-16 bg-gray-300 rounded-xl"></div>
                ))}
                <div className="h-40 bg-gray-300 rounded-xl"></div>
                <div className="h-12 bg-gray-300 rounded-xl w-48 mx-auto"></div>
              </div>
              <div className="lg:col-span-1">
                <div className="h-80 bg-gray-300 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <Banner
        src={contactUsBanner.src}
        header={contactUsBanner.header}
        text={contactUsBanner.text}
      />
      <div className="px-4 sm:px-6 2xl:px-0">
        <Heading
          heading={t("section2.title") ||"Get In Touch"}
          subheading={t("section2.description")}
        />
        <ContactForm />
      </div>
    </div>
  );
}

export default ContactUs;
