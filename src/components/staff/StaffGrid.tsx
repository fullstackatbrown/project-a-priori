import StaffCard from "./StaffCard";

export default function StaffGrid({
  members,
}: {
  members: Array<{
    name: string;
    role: string;
    bio: string;
    imageUrl?: string;
  }>;
}) {
  return (
    <div className="w-full max-w-6xl mt-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member, index) => (
          <StaffCard
            key={index}
            name={member.name}
            role={member.role}
            bio={member.bio}
            imageUrl={member.imageUrl}
          />
        ))}
      </div>
    </div>
  );
}
