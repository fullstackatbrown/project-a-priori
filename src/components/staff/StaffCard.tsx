export default function StaffCard({
  name,
  role,
  bio,
  imageUrl,
}: {
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col items-center text-center">
        <div className="w-32 h-32 rounded-full bg-gray-200 mb-4 overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-4xl">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-1">{name}</h3>
        <p className="text-sm font-medium text-gray-600 mb-3">{role}</p>
        <p className="text-sm text-gray-700 leading-relaxed">{bio}</p>
      </div>
    </div>
  );
}
