import StaffGrid from "@/components/staff/StaffGrid";

export default function Staff() {
  const content = {
    members: [
      {
        name: "Bob",
        role: "Editor-in-Chief",
        bio: "ex-bio-1",
      },
      {
        name: "Henry Greenhut",
        role: "Managing Editor",
        bio: "ex-bio-2, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
      },
      {
        name: "Alice Johnson",
        role: "Associate Editor",
        bio: "ex-bio-3, Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
      },
    ],
  };

  return (
    <div className="font-serif items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <StaffGrid members={content.members} />
    </div>
  );
}
