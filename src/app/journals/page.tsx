// src/app/journals/page.tsx
import cosmic from "@/cosmic/client";
import JournalsHomePage from "@/components/journals/JournalsGrid";

export default async function Journals() {
  const { objects: volumes } = await cosmic.objects.find({
    type: "journals",
    limit: 100,
    props: "slug,title,metadata,type",
    sort: "-metadata.date",
  });

  return (
    <main className="font-serif min-h-screen p-8">
      <JournalsHomePage volumes={volumes} />
    </main>
  );
}
