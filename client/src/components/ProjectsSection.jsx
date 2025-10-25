import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Pot1 from '@assets/generated_images/1-pot.png';
import Pot2 from '@assets/generated_images/2-pot.png';
import Pot3 from '@assets/generated_images/3-pot.png';
import Pot4 from '@assets/generated_images/4-pot.png';
import Pot5 from '@assets/generated_images/5-pot.png';
import Pot6 from '@assets/generated_images/6-pot.png';

export default function ProjectsSection() {
  const featuredProjects = [
    {
      title: '이랜드몰 Web/App',
      description: '대규모 커머스 웹 개발/리뉴얼 프로젝트의 통합 아키텍처 설계 및 성능 개선을 주도하고, 주문/상품 모듈 구조를 개선(최적화) 및 운영',
      image: Pot1,
      tags: ['SpringBoot', 'Next.js', 'PostgreSQL', 'Redis','Kafka', 'AWS Infra + EKS', 'ArgoCD'],
      github: '#',
      demo: 'https://www.elandmall.co.kr/',
    },
    {
      title: '뉴발란스 Web/App',
      description: 'Next.js 기반의 풀스택 쇼핑몰 애플리케이션. 결제 시스템 통합, 재고 관리, 주문 처리 등 완전한 커머스 기능을 구현했습니다.',
      image: Pot2,
      tags: ['SpringBoot', 'React.js', 'MySQL', 'Redis', 'RabbitMQ', 'AWS Infra + EKS', 'ArgoCD'],
      github: '#',
      demo: 'https://www.nbkorea.com/',
    },
    {
      title: '새롬소프트 운영환경 EKS 마이그레이션',
      description: '온프레미스 환경에서 운영 중인 레거시 시스템을 AWS EKS 기반 클라우드 인프라로 전환. VPC, EC2, S3, RDS, EKS 등 주요 리소스 구성 및 ArgoCD 기반 CI/CD 파이프라인 구축을 총괄.',
      image: Pot3,
      tags: ['AWS EKS', 'Jenkins', 'ArgoCD', 'Gitlab'],
      github: '#',
      demo: 'http://www.saeromsoft.com/main/?skin=sub02_1.html',
    },
  ];

  const otherProjects = [
    {
      title: '이츠모바일(애슐리/자연별곡) Web/App',
      description: '매장 관리 및 매출 분석을 위한 모바일 백오피스 앱 설계/구축 AA. React Native 기반 하이브리드 앱으로 프랜차이즈 매장 운영 효율화 달성.',
      image: Pot4,
      tags: ['SpringBoot', 'React Native', 'MySQL', 'Redis', 'Jenkins'],
      github: '#',
    },
    {
      title: '이랜드글로벌 HR Chatbot',
      description: '사내 인사/복지 문의 자동화 챗봇 설계 및 프로토타입 구현 AA. Azure AI 및 Keycloak 인증 연동으로 내부 HR 업무 효율화 실현.Gen AI를 활용한 HR 업무 챗봇 개발',
      image: Pot5,
      tags: ['SpringBoot', 'Next.js', 'PostgreSQL', 'GitOps', 'Jenkins'],
      github: '#',
    },
    {
      title: '이랜드차이나 SSO 시스템',
      description: '이랜드차이나 전사 통합인증(SSO) 아키텍처 설계 및 구축 담당. 계정 통합, 세션 관리, MFA 도입으로 글로벌 계열사 인증 일원화.',
      image: Pot6,
      tags: ['SpringBoot', 'Keycloak', 'Jenkins'],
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
                  <Button
                      variant="default"
                      size="sm"
                      className="gap-2"
                      onClick={() => window.open(project.demo, '_blank')}
                      data-testid={`button-demo-${index}`}>
                      <ExternalLink className="h-4 w-4" data-testid={`button-demo-${index}`}/>
                    Live Demo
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
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
