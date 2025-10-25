import {BabyIcon, Briefcase, Code, Rocket, School2Icon, Users} from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function ExperienceSection() {
  const info = [
    {
      icon: School2Icon,
      title: '최종학력',
      description: '인하대학교 소프트웨어융합공학 전공\n' +
          '2018.03 - 2022.02',
    },
    {
      icon: BabyIcon,
      title: '생년월일',
      description: '1994.09.12 (남)',
    },
    {
      icon: Users,
      title: '주소지',
      description: '경기도 부천시 중동 1038, 은하마을2단지 아파트 731동 801호',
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
              Personal Information
            </h2>
            <div className="h-1 w-20 bg-primary rounded-full"/>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            {info.map((highlight, index) => (
                <Card
                    key={index}
                    className="p-6 space-y-3 hover-elevate transition-all duration-300"
                    data-testid={`card-highlight-${index}`}
                >
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <highlight.icon className="h-6 w-6 text-primary"/>
                  </div>
                  <h3 className="text-lg font-medium">{highlight.title}</h3>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </Card>
            ))}
          </div>
        </div>
      </section>
  );
}
