import {ArrowDown, Code, Download, Eye, Rocket, Users} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection({ data }) {

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center px-8 overflow-hidden"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1
              className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
              data-testid="text-hero-name"
          >
            {data?.name || '이름'}
          </h1>
          <p
              className="text-xl md:text-2xl font-medium text-muted-foreground"
              data-testid="text-hero-title"
          >
            {data?.position || 'Full Stack Developer'}
          </p>
        </div>

        <p
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            data-testid="text-hero-bio"
        >
          {data?.summary || '사용자 경험을 최우선으로 생각하며 확장 가능한 웹 애플리케이션을 개발합니다.'}
        </p>



        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button
              size="lg"
              onClick={scrollToProjects}
              className="gap-2"
              data-testid="button-view-projects"
          >
            <Eye className="h-4 w-4"/>
            프로젝트 보기
          </Button>
          {/*<Button*/}
          {/*  size="lg"*/}
          {/*  variant="outline"*/}
          {/*  className="gap-2 backdrop-blur-sm"*/}
          {/*  data-testid="button-download-resume"*/}
          {/*>*/}
          {/*  <Download className="h-4 w-4" />*/}
          {/*  이력서 다운로드*/}
          {/*</Button>*/}
        </div>

        <div className="absolute bottom left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-muted-foreground"/>
        </div>
      </div>
    </section>
  );
}
