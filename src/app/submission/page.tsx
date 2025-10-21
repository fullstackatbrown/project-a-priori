import Header from "@/components/submission/Header";
import FormEmbed from "@/components/submission/FormEmbed";

export default function Submission() {

  const content = {
    // content will eventually come from Cosmic
    title: "Submit Your Work Here!",
    description: "We look forward to reviewing your work.",
    formEmbed:
      "https://docs.google.com/forms/d/e/1FAIpQLSfozgkRgQtZ6HCcBv1f5hKVy97S0ave7O4pHT3K1Hvpg80YWQ/viewform?embedded=true",
  };


  return (
    <div className="font-serif items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Header title={content.title} description={content.description}/>
      <FormEmbed formEmbed={content.formEmbed} />
    </div>
  );
}
