import { Badge } from '@/components/ui/badge';

export default function SkillsSection({ data }) {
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
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight" data-testid="text-skills-title">
            Skills
          </h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        {skillCategories.length > 0 ? (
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
        ) : (
          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-sm px-4 py-2 hover-elevate cursor-default"
                data-testid={`badge-skill-${index}`}
              >
                {skill}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
