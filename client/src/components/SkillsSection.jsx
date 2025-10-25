import {BabyIcon, Briefcase, Code, Rocket, School2Icon, Users} from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function SkillsSection({ data }) {

  const experiences = [
    {
      company: '우리에프아이에스',
      role: '컴플라이언스지원팀, Application Architect',
      period: '2025.05 - 현재',
      achievements: [
        '전사 TA/AA/DA 표준 수립 및 감독',
        '전사 프로젝트 기술 검토',
        '솔루션, 서비스, 인프라 개발 방법론 제/개정',
        'IT 품질 규정 및 매뉴얼 제/개정',
        '대외 사업 AA',
      ],
    },
    {
      company: '이랜드이노플',
      role: '인프라테크부, Application Architect 팀장',
      period: '2023.01 - 2025.04',
      fix: '경영 악화로 퇴직 (절반 규모의 스핀오프)',
      achievements: [
        '전사 대내외 시스템 CI/CD 담당 (30개 이상의 시스템 CI/CD Pipeline을 직접 구축 및 운영)',
        '신규 프로젝트 아키텍처 설계 및 프레임워크 구축 지원',
        '인턴/신입/경력 개발직군 대상 프레임워크 교육 및 가이드',
        '대외 MSP 신사업 PL',
      ],
    },
    {
      company: '티맥스가이아(전 티맥스A&C 오피스)',
      role: 'PK팀, Full Stack Developer',
      period: '2022.07 - 2022.12',
      fix: '경영 악화로 퇴직 (급여 지급 지연)',
      achievements: [
        'MS Word 및 한컴한글 제품 스펙 및 기능분석',
        '자사 Word 제품 개발',
        'CI/CD pipeline 구성 및 유지보수',
      ],
    },
    {
      company: '천재교과서',
      role: '디지털참고서사업팀, Backend Developer',
      period: '2022.02 - 2022.07',
      fix: '구조 조정으로 인한 퇴직 (비주류 팀 권고사직)',
      achievements: [
        '초, 중, 고 문제풀이 앱 D-Book 개발',
        'AWS 인프라 및 CI/CD pipeline 구성',
        '프로덕트 기획, 설계, 개발, 배포 모든과정 기여',
      ],
    },
    {
      company: '코드로보(스타트업)',
      role: '개발팀장, Full Stack Developer',
      period: '2021.07 - 2021.12',
      fix: '경영 악화로 퇴직 (폐업)',
      achievements: [
        '소셜커머스 앱, 허니조이 iOS/Android APP 개발',
        'AWS 인프라 및 CI/CD pipeline 구성',
        '프로덕트 개발의 모든 과정 참여',
      ],
    },
    {
      company: '삼성물산 골프사업팀',
      role: '경기진행부, Full Stack Developer',
      period: '2012.07 - 2017.03',
      fix: '학업(대학 진학)을 위한 퇴직',
      achievements: [
        '골프카트 관제 및 홀 주문 시스템 유지보수',
        '캐디근무관리 시스템 유지보수 및 기능개발',
        '시스템 버전 테스트 및 릴리즈',
        '현장 특성에 맞는 캐디 근무관리 기능 개선으로 팀당 Tee-off 시간 2분 단축 (연간 약 10,000팀 추가 부킹)',
      ],
    },
  ];

  // API에서 받은 skills 문자열을 파싱
  const parseSkills = (skillsString) => {
    if (!skillsString) return [];
    // 쉼표, 세미콜론, 슬래시 등으로 분리
    return skillsString
      .split(/[,;/]/)
      .map(skill => skill.trim())
      .filter(skill => skill.length > 0);
  };

  const allSkills = parseSkills(data?.skills);
  
  // 스킬을 4개 카테고리로 나누기 (간단히 4등분)
  const chunkSize = Math.ceil(allSkills.length / 4);
  const skillCategories = [
    {
      title: 'Languages',
      skills: allSkills.slice(0, chunkSize),
    },
    {
      title: 'Frameworks',
      skills: allSkills.slice(chunkSize, chunkSize * 2),
    },
    {
      title: 'Tools',
      skills: allSkills.slice(chunkSize * 2, chunkSize * 3),
    },
    {
      title: 'Skills',
      skills: allSkills.slice(chunkSize * 3),
    },
  ].filter(category => category.skills.length > 0);

  return (
      <section
          id="skills"
          className="py-24 md:py-32 px-8"
          data-testid="section-skills"
      >
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-experience-title">
              Experience
            </h2>
            <div className="h-1 w-20 bg-primary rounded-full"/>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border"/>

            <div className="space-y-16">
              {experiences.map((exp, index) => (
                  <div
                      key={index}
                      className={`relative flex flex-col md:flex-row gap-8 ${
                          index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                      }`}
                      data-testid={`card-experience-${index}`}
                  >
                    <div className="flex-1"/>

                    <div
                        className="absolute left-0 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary flex items-center justify-center border-4 border-background">
                      <Briefcase className="h-5 w-5 text-primary-foreground"/>
                    </div>

                    <div className="flex-1 ml-16 md:ml-0">
                      <div
                          className="bg-card border rounded-md p-8 space-y-4 hover-elevate transition-all duration-300">
                        <div>
                          <h3 className="text-2xl font-medium" data-testid={`text-company-${index}`}>
                            {exp.company}
                          </h3>
                          <p className="text-xl text-muted-foreground mt-1" data-testid={`text-role-${index}`}>
                            {exp.role}
                          </p>
                          <p className="text-sm font-mono text-muted-foreground mt-2"
                             data-testid={`text-period-${index}`}>
                            {exp.period}
                          </p>
                          <p className="text-sm font-mono text-muted-foreground mt-2"
                             data-testid={`text-period-${index}`}>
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
                          {exp.fix ? (
                                  <>
                                    <br/>
                                    <p className="text-red-500">
                                      퇴직사유: {exp.fix}
                                    </p>
                                  </>
                              )
                              : ''}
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
