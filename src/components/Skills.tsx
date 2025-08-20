import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Code, Database, Brain, Palette, Globe, Terminal } from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      icon: Palette,
      name: 'HTML',
      level: 90,
      description: 'Semantic markup and modern HTML5 features',
    },
    {
      icon: Palette,
      name: 'CSS',
      level: 85,
      description: 'Responsive design, Flexbox, Grid, and animations',
    },
    {
      icon: Terminal,
      name: 'Python Programming',
      level: 88,
      description: 'Data structures, algorithms, and automation',
    },
    {
      icon: Database,
      name: 'DBMS',
      level: 80,
      description: 'SQL, database design, and optimization',
    },
    {
      icon: Brain,
      name: 'Problem Solving',
      level: 92,
      description: 'Algorithmic thinking and competitive programming',
    },
    {
      icon: Globe,
      name: 'JavaScript',
      level: 75,
      description: 'ES6+, DOM manipulation, and modern frameworks',
    },
  ];

  const categories = [
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Programming',
      skills: ['Python Programming', 'Problem Solving'],
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Database',
      skills: ['DBMS'],
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            My <span className="bg-gradient-primary bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for modern web development and problem-solving
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {categories.map((category, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-soft transition-all duration-300 hover:-translate-y-2 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-0">
                <div className={`h-4 bg-gradient-to-r ${category.color}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">{category.title}</h3>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="inline-block bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm mr-2 mb-2">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <Card key={index} className="hover:shadow-soft transition-all duration-300 hover:-translate-y-1 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-primary rounded-lg">
                    <skill.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-lg font-semibold text-foreground">{skill.name}</h4>
                      <span className="text-sm font-medium text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center animate-fade-in">
          <h3 className="text-2xl font-bold mb-8 text-foreground">Additional Expertise</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Git & GitHub', 'Responsive Design', 'Algorithm Design', 'Data Structures', 'Code Optimization', 'Digital Marketing'].map((skill, index) => (
              <span key={index} className="bg-gradient-primary text-white px-6 py-3 rounded-full text-sm font-medium hover:shadow-glow transition-all duration-300 hover:scale-105">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;