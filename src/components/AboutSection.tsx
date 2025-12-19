const AboutSection = () => {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="About me"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          About
        </h2>
      </div>
      
      <div>
        <p className="mb-4 text-muted-foreground">
          I'm a developer passionate about crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering. My favorite work lies at the intersection of design and development, creating experiences that not only look great but are meticulously built for performance and usability.
        </p>
        
        <p className="mb-4 text-muted-foreground">
          Currently based in{' '}
          <span className="text-foreground font-medium">Cairo, Egypt</span>, I've had the opportunity to develop software across a variety of settings — from{' '}
          <span className="font-medium text-foreground">
            remote teams in Saudi Arabia
          </span>{' '}
          and{' '}
          <span className="font-medium text-foreground">
            Canada
          </span>{' '}
          to{' '}
          <span className="font-medium text-foreground">
            on-site positions in Egypt
          </span>
          . My focus lies on building responsive, high-performance web applications using React.js, Next.js, and Tailwind CSS.
        </p>
        
        <p className="text-muted-foreground">
          In my spare time, I'm usually exploring new technologies, contributing to open-source projects, or enhancing my skills in modern web development practices.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
