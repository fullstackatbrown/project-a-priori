export default function FormEmbed({ formEmbed }: { formEmbed: string }) {
  return (
    <section className="w-full max-w-3xl bg-white p-6 rounded-2xl shadow-md">
      <iframe
        src={formEmbed}
        width="100%"
        height="800"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        className="rounded-xl"
      >
        Loading…
      </iframe>
    </section>
  );
}
