export default function CommentReview() {
  return (
    <div className="dashboard-card">
      <div className="text-sm text-[#A0A3BD] mb-3">Comment & Review</div>

      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="w-12 h-12 bg-gray-700 rounded-md flex items-center justify-center">A</div>
          <div>
            <div className="text-sm font-semibold">UserName</div>
            <div className="text-xs text-[#A0A3BD]">Sunday 7:00 PM</div>
            <div className="text-sm mt-2">Lorem ipsum dolor sit amet, consectetur.</div>
          </div>
        </div>

        <div className="flex gap-3">
          <div className="w-12 h-12 bg-gray-700 rounded-md flex items-center justify-center">B</div>
          <div>
            <div className="text-sm font-semibold">UserTwo</div>
            <div className="text-xs text-[#A0A3BD]">Saturday 5:00 PM</div>
            <div className="text-sm mt-2">Sed do eiusmod tempor incididunt ut labore.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
