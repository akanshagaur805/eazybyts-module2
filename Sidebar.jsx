import ProfileCard from "./ProfileCard";
import InfoSection from "./InfoSection";
import NewsSection from "./NewsSection";
import PromotionSection from "./PromotionSection";

export default function Sidebar() {
  return (
    <div
      className="fixed left-0 top-0 h-full w-[300px] p-6 overflow-auto"
      style={{
        background: "linear-gradient(180deg,#0E101D,#0B0D14)",
        borderTopRightRadius: "28px",
        borderBottomRightRadius: "28px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
      }}
    >
      <div className="text-white text-2xl font-bold mb-6">Stock market daashboard</div>

      <ProfileCard />
      <div className="mt-6 space-y-4">
        <InfoSection />
        <NewsSection />
        <PromotionSection />
      
      </div>

      <div className="mt-8 text-sm text-gray-400">© Akansha </div>
    </div>
  );
}
