import { Card } from "@/components/ui/card";
import { useTranslations } from 'next-intl';
import Link from "next/link";

function JobsFollowersLinks() {
  const t = useTranslations("companyProfile");
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
      <Card className="w-full h-full">
        <div className="w-full h-full flex flex-col items-center justify-center space-y-2">
          <h1 className="h2-gradient-text text-xl font-semibold">{t("jobs")}</h1>
          <p className="text-4xl text-black font-bold">400+</p>
        </div>
      </Card>
      <Card className="w-full h-full">
        <div className="w-full h-full flex flex-col items-center justify-center space-y-2">
          <h1 className="h2-gradient-text text-xl font-semibold">{t("followers")}</h1>
          <p className="text-4xl text-black font-bold">400+</p>
        </div>
      </Card>
      <Card className="w-full h-full">
        <div className="w-full h-full flex flex-col items-center justify-center space-y-2">
          <h1 className="h2-gradient-text text-xl font-semibold">{t("Links.title")}</h1>

          <div className="flex flex-col items-center justify-center space-y-2">
            <Link href="/">{t("Links.website")}</Link>
            <Link href="/">{t("Links.facebook")}</Link>
            <Link href="/">{t("Links.instagram")}</Link>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default JobsFollowersLinks;
