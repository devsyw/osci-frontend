import { Mail, Github, Linkedin, Twitter, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactSection({ data }) {
  const socialLinks = [
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com',
      handle: '@developer',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com',
      handle: 'developer',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com',
      handle: '@developer',
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-8"
      data-testid="section-contact"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
        </div>

        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto" data-testid="text-contact-desc">
          새로운 프로젝트나 협업 기회에 관심이 있으시다면 언제든지 연락주세요.
          함께 멋진 것을 만들어보아요!
        </p>

        <div className="space-y-8">
          {data?.email && (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 text-2xl md:text-3xl font-medium hover-elevate active-elevate-2 px-6 py-3 rounded-md transition-all"
              data-testid="link-email"
            >
              <Mail className="h-8 w-8 text-primary" />
              {data.email}
            </a>
          )}

          {data?.phone && (
            <div className="flex items-center justify-center gap-3 text-xl text-muted-foreground">
              <Phone className="h-6 w-6" />
              {data.phone}
            </div>
          )}

          <div className="flex items-center justify-center gap-4 pt-8">
            {socialLinks.map((social, index) => (
              <Button
                key={index}
                variant="outline"
                size="icon"
                className="h-12 w-12"
                onClick={() => console.log(`Opening ${social.name}`)}
                data-testid={`button-social-${social.name.toLowerCase()}`}
              >
                <social.icon className="h-5 w-5" />
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 text-sm text-muted-foreground">
            {socialLinks.map((social, index) => (
              <div key={index} className="space-y-1" data-testid={`text-social-${index}`}>
                <p className="font-medium text-foreground">{social.name}</p>
                <p className="font-mono">{social.handle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
