import { Code, Rocket, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import profileImage from '@assets/generated_images/profile-dall.jpg';

export default function AboutSection({ data }) {
  const highlights = [
    {
      icon: Code,
      title: '도메인 경험',
      description: '커머스, 금융, 인증/인가 영역에 대한 설계-분석-구축 수행이 가능합니다.',
    },
    {
      icon: Rocket,
      title: '성역없는 역량',
      description: '프론트엔드, 백엔드, Devops 모든 영역에 대해 탐구합니다.',
    },
    {
      icon: Users,
      title: '책임감과 계획성',
      description: 'AA를 맡았던 프로젝트들을 단 한번의 지연없이, 높은 고객 만족도로 수행해왔습니다.',
    },
  ];

  const yearsOfExperience = data?.yearsOfExperience || 0;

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
                {data?.position || ''} {data?.name || ''}입니다.
              </p>
              <p>
                {/*{data?.summary || '사용자 중심의 웹 애플리케이션을 만드는 것에 열정을 가지고 있습니다.'}*/}
                안녕하세요! 저는 프론트엔드부터 백엔드, 그리고 인프라 레벨까지 폭넓은 경험을 쌓아온 서영우입니다. 저는 서비스 설계부터 개발, 배포까지 전 과정을 아우르는 것을 즐깁니다. 새로운 기술을
                배우는 데 거리낌이 없고, 주어진 문제를 해결하기 위해 가장 알맞은 접근 방식을 모색하는 편입니다.
                <br/><br/>
                주요 프로젝트에서는 단순히 코드를 작성하는 데 그치지 않고, CI/CD 파이프라인 자동화나 레거시 서버 개선, 기능/비기능적 요구사항에 대한 클라이언트와의 소통, 대용량 트래픽 이벤트
                처리 등 전반적인 부분을 리딩해 왔습니다.
                <br/><br/>
                입사하게 된다면, 앞으로도 언제 어디서든 빠르게 적응해 기여할 수 있는 믿음직한 엔지니어가 되기 위해 끊임없이 노력하겠습니다. 감사합니다.
              </p>
              {data?.email && (
                <p className="text-sm">
                  <span className="font-medium text-foreground">Email: </span>
                  <a href={`mailto:${data.email}`} className="hover-elevate active-elevate-2 px-1 rounded">
                    {data.email}
                  </a>
                </p>
              )}
              {data?.phone && (
                <p className="text-sm">
                  <span className="font-medium text-foreground">Phone: </span>
                  {data.phone}
                </p>
              )}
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
