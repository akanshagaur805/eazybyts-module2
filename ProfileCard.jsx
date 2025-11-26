export default function ProfileCard() {
  return (
    <div className="dashboard-card">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-gray-700 rounded-md flex items-center justify-center text-xl"></div>
        <div>
          <div className="font-semibold"> Profile</div>
          <div className="text-sm text-[#A0A3BD]">Hello costumer , Welcome back</div>
        </div>
      </div>
    </div>
  );
}
