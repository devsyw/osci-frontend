import { Code, Rocket, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import profileImage from '@assets/generated_images/Professional_developer_headshot_portrait_1f3c7c49.png';

export default function AboutSection() {
  const highlights = [
    {
      icon: Code,
      title: '클린 코드',
      description: '유지보수 가능한 코드 작성',
    },
    {
      icon: Rocket,
      title: '빠른 학습',
      description: '새로운 기술 습득에 능숙',
    },
    {
      icon: Users,
      title: '팀 협업',
      description: '원활한 커뮤니케이션',
    },
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 px-8"
      data-testid="section-about"
    >
      <div className="max-w-3xl mx-auto">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-about-title">
            About Me
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="space-y-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img
              src={profileImage}
              alt="Profile"
              className="w-48 h-48 rounded-full object-cover border-4 border-border"
              data-testid="img-profile"
            />
            
            <div className="flex-1 space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
              <p>
                안녕하세요! 3년차 풀스택 개발자 김개발입니다. 
                사용자 중심의 웹 애플리케이션을 만드는 것에 열정을 가지고 있습니다.
              </p>
              <p>
                React, TypeScript, Node.js를 주로 사용하며, 
                최신 웹 기술 트렌드를 빠르게 습득하고 프로젝트에 적용합니다.
                성능 최적화와 사용자 경험 개선에 특히 관심이 많습니다.
              </p>
              <p>
                협업을 통해 더 나은 결과를 만들어내는 것을 좋아하며,
                코드 리뷰와 지식 공유를 즐깁니다.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="p-6 space-y-3 hover-elevate transition-all duration-300"
                data-testid={`card-highlight-${index}`}
              >
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                  <highlight.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-medium">{highlight.title}</h3>
                <p className="text-sm text-muted-foreground">{highlight.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
