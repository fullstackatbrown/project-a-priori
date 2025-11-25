const MissionSection = ({ metadata }: { metadata: any }) => (
  <section className="bg-white rounded-xl shadow-md p-8 max-w-md w-full mx-auto mb-8 font-serif">
    <h2 className="text-4xl mb-4 text-gray-800">{metadata.title || "Our Mission"}</h2>
    <p className="text-gray-700 leading-relaxed">
      {metadata.mission_statement || "Our mission is to empower users..."}
    </p>
  </section>
);

export default MissionSection;