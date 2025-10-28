import Header from "@/components/submission/Header";
import FormEmbed from "@/components/submission/FormEmbed";
import { createBucketClient } from "@cosmicjs/sdk";

export default async function Submission() {
  const cosmic = createBucketClient({
    bucketSlug: process.env.BUCKET_SLUG!,
    readKey: process.env.BUCKET_READ_KEY!,
  });

  const { object } = await cosmic.objects
    .findOne({
      type: "submission-page",
      slug: "submission-page",
    })
    .props("slug,title,metadata,type")
    .depth(1);

  const content = {
    title: object.metadata?.page_text || object.title,
    formEmbed: object.metadata?.google_form_link || "",
  };

  return (
    <div className="font-serif items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Header title={content.title} description="" />
      <FormEmbed formEmbed={content.formEmbed} />
    </div>
  );
}
