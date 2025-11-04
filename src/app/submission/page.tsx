import Image from "next/image";
import Header from "@/components/submission/Header";
import FormEmbed from "@/components/submission/FormEmbed";
import cosmic from '@/cosmic/client';

export default async function Submission() {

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
    <div className="font-georgia items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Header title={content.title} description="" />
      <Image
        src="/plato.png"
        alt="Image of Plato's head"
        width={176}
        height={132}
        className="-mt-8.5"
      />
      <FormEmbed formEmbed={content.formEmbed} />
    </div>
  );
}
