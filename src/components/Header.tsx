import Navigation from './Navigation';
import SocialLinks from './SocialLinks';
import { personalInfo } from '@/data/portfolio';

const Header = () => {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          <a href="/">{personalInfo.name}</a>
        </h1>
        
        <h2 className="mt-3 text-lg font-medium tracking-tight text-foreground sm:text-xl">
          {personalInfo.title}
        </h2>
        
        <p className="mt-4 max-w-xs leading-normal text-muted-foreground">
          {personalInfo.tagline}
        </p>
        
        <div className="mt-12">
          <Navigation />
        </div>
      </div>
      
      <div className="mt-8">
        <SocialLinks />
      </div>
    </header>
  );
};

export default Header;
