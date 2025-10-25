import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import dashboardImg from '@assets/generated_images/Dashboard_web_application_mockup_09d9a389.png';
import ecommerceImg from '@assets/generated_images/E-commerce_mobile_app_interface_e41cac2a.png';
import taskImg from '@assets/generated_images/Task_management_app_interface_bf6fd1ba.png';

export default function ProjectsSection() {
  const featuredProjects = [
    {
      title: '데이터 분석 대시보드',
      description: '실시간 데이터 시각화 및 분석 도구. React와 D3.js를 활용하여 복잡한 데이터를 직관적으로 표현했습니다. 성능 최적화를 통해 대용량 데이터 처리가 가능합니다.',
      image: dashboardImg,
      tags: ['React', 'TypeScript', 'D3.js', 'Node.js'],
      github: '#',
      demo: '#',
    },
    {
      title: '전자상거래 플랫폼',
      description: 'Next.js 기반의 풀스택 쇼핑몰 애플리케이션. 결제 시스템 통합, 재고 관리, 주문 처리 등 완전한 커머스 기능을 구현했습니다.',
      image: ecommerceImg,
      tags: ['Next.js', 'PostgreSQL', 'Stripe', 'Tailwind'],
      github: '#',
      demo: '#',
    },
  ];

  const otherProjects = [
    {
      title: '작업 관리 도구',
      description: '팀 협업을 위한 칸반 보드 스타일의 작업 관리 애플리케이션',
      image: taskImg,
      tags: ['React', 'Firebase', 'Material-UI'],
      github: '#',
    },
    {
      title: '날씨 예보 앱',
      description: 'OpenWeather API를 활용한 실시간 날씨 정보 제공',
      tags: ['React', 'API Integration', 'Chart.js'],
      github: '#',
    },
    {
      title: '마크다운 에디터',
      description: '실시간 프리뷰를 지원하는 웹 기반 마크다운 에디터',
      tags: ['React', 'CodeMirror', 'Markdown'],
      github: '#',
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 md:py-32 px-8 bg-muted/30"
      data-testid="section-projects"
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-projects-title">
            Projects
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="space-y-24">
          {featuredProjects.map((project, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center`}
              data-testid={`card-featured-project-${index}`}
            >
              <div className="flex-1">
                <div className="aspect-video rounded-md overflow-hidden border bg-card hover-elevate transition-all duration-300">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-project-${index}`}
                  />
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div>
                  <h3 className="text-3xl font-medium mb-3" data-testid={`text-project-title-${index}`}>
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-project-desc-${index}`}>
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="text-xs font-mono"
                      data-testid={`badge-tech-${index}-${tagIndex}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button variant="default" size="sm" className="gap-2" data-testid={`button-demo-${index}`}>
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2" data-testid={`button-github-${index}`}>
                    <Github className="h-4 w-4" />
                    GitHub
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h3 className="text-2xl font-medium mb-8" data-testid="text-other-projects">
            Other Projects
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card
                key={index}
                className="p-6 space-y-4 hover-elevate transition-all duration-300"
                data-testid={`card-other-project-${index}`}
              >
                {project.image && (
                  <div className="aspect-video rounded-md overflow-hidden border bg-muted">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="space-y-3">
                  <h4 className="text-xl font-medium" data-testid={`text-other-title-${index}`}>
                    {project.title}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`text-other-desc-${index}`}>
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="outline"
                      className="text-xs font-mono"
                      data-testid={`badge-other-tech-${index}-${tagIndex}`}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full gap-2"
                  data-testid={`button-other-github-${index}`}
                >
                  <Github className="h-4 w-4" />
                  View on GitHub
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
