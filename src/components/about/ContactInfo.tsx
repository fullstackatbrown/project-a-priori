const ContactInfo = ({ metadata }: { metadata: any }) => (
  <section className="p-8 max-w-md w-full mx-auto font-serif text-center">
    <h2 className="text-4xl mb-4 text-foreground text-center">Contact Us</h2>
    <div className="font-sans space-y-3">
      <div className="flex items-center space-x-3 justify-center">
        <span className="inline-block bg-primary-light text-secondary rounded-full p-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M16 12v1a4 4 0 01-8 0v-1" />
            <path d="M12 17v.01" />
            <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>
        <a href="mailto:info@example.com" className="hover:underline font-medium">
          {metadata.email || ""}
        </a>
      </div>
      <div className="flex items-center space-x-3 justify-center">
        <span className="inline-block bg-primary-light text-secondary rounded-full p-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22.46 6c-.77.35-1.6.59-2.46.7a4.28 4.28 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04A4.27 4.27 0 0016.11 4c-2.37 0-4.29 1.92-4.29 4.29 0 .34.04.67.11.99A12.13 12.13 0 013 5.1a4.28 4.28 0 001.32 5.72c-.7-.02-1.36-.21-1.94-.53v.05c0 2.1 1.5 3.85 3.5 4.25-.36.1-.74.16-1.13.16-.28 0-.54-.03-.8-.08.54 1.7 2.1 2.94 3.95 2.97A8.6 8.6 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.7 8.7 0 0024 4.59a8.48 8.48 0 01-2.54.7z"/>
          </svg>
        </span>
        <a href="https://twitter.com/example" className="hover:underline font-medium" target="_blank" rel="noopener noreferrer">
          {metadata.instagram || ""}
        </a>
      </div>
    </div>
  </section>
);

export default ContactInfo;
