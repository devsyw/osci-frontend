import { Badge } from '@/components/ui/badge';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Languages',
      skills: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS', 'SQL'],
    },
    {
      title: 'Frameworks',
      skills: ['React', 'Next.js', 'Node.js', 'Express', 'Tailwind CSS'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'Docker', 'AWS', 'PostgreSQL', 'MongoDB'],
    },
    {
      title: 'Soft Skills',
      skills: ['팀 협업', '문제 해결', '커뮤니케이션', '애자일', '멘토링'],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-8"
      data-testid="section-skills"
    >
      <div className="max-w-4xl mx-auto">
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-skills-title">
            Skills
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="space-y-4"
              data-testid={`card-skill-category-${index}`}
            >
              <h3 className="text-2xl font-medium" data-testid={`text-category-${index}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="text-sm px-4 py-2 hover-elevate cursor-default"
                    data-testid={`badge-skill-${index}-${skillIndex}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
