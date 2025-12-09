const MissionSection = ({ metadata }: { metadata: any }) => (
  <section className="rounded-xl p-8 w-3/4 mx-auto font-serif">
    <h2 className="text-5xl mb-8 text-secondary text-center">
      {metadata.title || "Our Mission"}
    </h2>
    <p className="text-foreground leading-relaxed text-center">
      {metadata.mission_statement || "Our mission is to empower users..."}
    </p>
  </section>
);

export default MissionSection;
