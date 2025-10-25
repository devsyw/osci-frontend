import { Briefcase } from 'lucide-react';

export default function ExperienceSection() {
  const experiences = [
    {
      company: '테크 스타트업',
      role: 'Senior Full Stack Developer',
      period: '2023.01 - 현재',
      achievements: [
        'React 기반 관리자 대시보드 개발 및 성능 40% 개선',
        'RESTful API 설계 및 구현으로 서비스 확장성 향상',
        'CI/CD 파이프라인 구축으로 배포 시간 60% 단축',
        '주니어 개발자 멘토링 및 코드 리뷰 진행',
      ],
    },
    {
      company: 'IT 서비스 기업',
      role: 'Full Stack Developer',
      period: '2021.03 - 2022.12',
      achievements: [
        'Next.js를 활용한 전자상거래 플랫폼 구축',
        'Node.js 기반 마이크로서비스 아키텍처 설계',
        'PostgreSQL 쿼리 최적화로 응답 시간 50% 단축',
        '애자일 방법론을 활용한 스프린트 기획 및 실행',
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 md:py-32 px-8 bg-muted/30"
      data-testid="section-experience"
    >
      <div className="max-w-4xl mx-auto">
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-experience-title">
            Experience
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                data-testid={`card-experience-${index}`}
              >
                <div className="flex-1" />
                
                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center border-4 border-background">
                  <Briefcase className="h-5 w-5 text-primary-foreground" />
                </div>

                <div className="flex-1 ml-16 md:ml-0">
                  <div className="bg-card border rounded-md p-8 space-y-4 hover-elevate transition-all duration-300">
                    <div>
                      <h3 className="text-2xl font-medium" data-testid={`text-company-${index}`}>
                        {exp.company}
                      </h3>
                      <p className="text-xl text-muted-foreground mt-1" data-testid={`text-role-${index}`}>
                        {exp.role}
                      </p>
                      <p className="text-sm font-mono text-muted-foreground mt-2" data-testid={`text-period-${index}`}>
                        {exp.period}
                      </p>
                    </div>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                          data-testid={`text-achievement-${index}-${i}`}
                        >
                          <span className="text-primary mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
