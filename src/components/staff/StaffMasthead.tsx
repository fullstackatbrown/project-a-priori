interface StaffMember {
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
}

interface PositionGroup {
  role: string;
  members: StaffMember[];
}

interface StaffMastheadProps {
  editorsInChief: StaffMember[];
  positionGroups: PositionGroup[];
}

export default function StaffMasthead({
  editorsInChief,
  positionGroups,
}: StaffMastheadProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="w-full h-px bg-divider mb-12" />

      <div className="text-center mb-16">
        <h1 className="text-[100px] leading-none font-serif mb-6">Masthead</h1>
        <h2 className="text-[52px] leading-[100%] font-serif font-[400]">
          The 26th Editorial Board
        </h2>
      </div>

      {editorsInChief.length > 0 && (
        <div className="mb-16">
          <h3 className="text-center text-xl font-bold mb-8">
            Editors-in-Chief
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {editorsInChief.map((editor, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                {editor.imageUrl && (
                  <div className="w-32 h-32 rounded-full overflow-hidden mb-4">
                    <img
                      src={editor.imageUrl}
                      alt={editor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <p className="text-sm uppercase tracking-wider font-bold mb-2">
                  {editor.name}
                </p>
                {editor.bio && <p className="text-sm">{editor.bio}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-12">
        {positionGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="text-center w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]">
            <h3 className="text-lg font-bold">{group.role}</h3>
            <div className="space-y-2">
              {group.members.map((member, memberIndex) => (
                <p key={memberIndex} className="text-sm uppercase tracking-wider">
                  {member.name}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
