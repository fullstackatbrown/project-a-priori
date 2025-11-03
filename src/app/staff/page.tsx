import StaffGrid from "@/components/staff/StaffGrid";
import cosmic from "@/cosmic/client";

export default async function Staff() {
  const { objects: staffData } = await cosmic.objects
    .find({ type: "staff" })
    .limit(10)
    .props("slug,title,metadata,type")
    .depth(1)
    .sort("order");

  const members = staffData.map((staff: any) => ({
    name: staff.metadata.name || staff.title,
    role: staff.metadata.role?.value || staff.metadata.role || "",
    bio: staff.metadata.bio || "",
    imageUrl: staff.metadata.photo?.imgix_url,
  }));

  return (
    <div className="font-serif items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <StaffGrid members={members} />
    </div>
  );
}
