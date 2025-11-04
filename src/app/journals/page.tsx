// src/app/journals/page.tsx
import cosmic from "@/cosmic/client";
import JournalsGrid from "@/components/journals/JournalsGrid";

export default async function Journals() {
  const { objects: volumes } = await cosmic.objects.find({
    type: "journals",
    limit: 100,
    props: "slug,title,metadata,type",
    sort: "-metadata.date",
  });

  console.log(volumes[0].metadata);
  return (
    <main className="font-serif min-h-screen bg-white text-gray-900 p-8">
      <JournalsGrid volumes={volumes} />
    </main>
  );
}
