import { useTranslations } from 'next-intl';


const page = () => {
  const t = useTranslations("messageClient");
  return (
    <div className='flex justify-center items-center h-[500px] select-none'>
      {t("layout")}
    </div>
  );
};

export default page;