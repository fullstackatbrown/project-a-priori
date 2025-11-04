import StaffMasthead from "@/components/staff/StaffMasthead";
import cosmic from "@/cosmic/client";

type StaffMember = {
  name: string;
  role: string;
  roleSlug: string;
  bio: string;
  imageUrl?: string;
};

export default async function Staff() {
  const { objects: staffData } = await cosmic.objects
    .find({ type: "staff" })
    .limit(100)
    .props("slug,title,metadata,type")
    .depth(1);

  const { objects: roleData } = await cosmic.objects
    .find({ type: "roles" })
    .props("slug,title,metadata")
    .depth(0);

  const members = staffData.map((staff: any) => ({
    name: staff.metadata.name || staff.title,
    role: staff.metadata.role?.title || staff.metadata.role?.value || staff.metadata.role || "",
    roleSlug: staff.metadata.role?.slug || "",
    bio: staff.metadata.bio || "",
    imageUrl: staff.metadata.photo?.imgix_url,
  }));

  const roleOrderMap = roleData.reduce((acc: Record<string, number>, role: any) => {
    acc[role.slug] = role.metadata.order || 999;
    return acc;
  }, {});

  const roleTitleMap = roleData.reduce((acc: Record<string, string>, role: any) => {
    acc[role.slug] = role.title;
    return acc;
  }, {});

  const editorsInChief = members.filter((member: StaffMember) =>
    roleOrderMap[member.roleSlug] === 1
  );

  const groupedMembers = members.filter((member: StaffMember) => {
    const order = roleOrderMap[member.roleSlug];
    return order && order > 1;
  });

  const groupedPositions = groupedMembers.reduce((acc: Record<string, StaffMember[]>, member: StaffMember) => {
    const roleSlug = member.roleSlug || "other";
    if (!acc[roleSlug]) {
      acc[roleSlug] = [];
    }
    acc[roleSlug].push(member);
    return acc;
  }, {});

  const positionGroups = Object.entries(groupedPositions)
    .map(([roleSlug, membersInRole]) => ({
      role: roleTitleMap[roleSlug] || roleSlug,
      members: membersInRole as StaffMember[],
      order: roleOrderMap[roleSlug] || 999
    }))
    .sort((a, b) => a.order - b.order);

  return (
    <div className="font-serif items-center justify-items-center min-h-screen pt-8 px-8 pb-20 sm:pt-8 sm:px-20">
      <StaffMasthead
        editorsInChief={editorsInChief}
        positionGroups={positionGroups}
      />
    </div>
  );
}
