import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/samehsalehelkhayat',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/samehsalehelkhayat',
    icon: Linkedin,
  },
  {
    name: 'Email',
    url: 'mailto:samehsalehelkhayat@gmail.com',
    icon: Mail,
  },
  {
    name: 'Resume',
    url: '#',
    icon: FileText,
  },
];

const SocialLinks = () => {
  return (
    <ul className="flex items-center gap-5" aria-label="Social media">
      {socialLinks.map(({ name, url, icon: Icon }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-muted-foreground transition-colors duration-200 hover:text-foreground focus-ring rounded"
            aria-label={`${name} (opens in a new tab)`}
          >
            <Icon className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
