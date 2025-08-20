import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Code, Trophy, Users } from 'lucide-react';
import krishnaProfile from '@/assets/krishna-profile.jpg';

const About = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'B.Tech at Maharana Pratap Engineering College, Kanpur (2026)',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Frontend Developer with modern web technologies',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Trophy,
      title: 'Competitive Coding',
      description: 'Strong problem-solving skills and algorithmic thinking',
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      icon: Users,
      title: 'Internship',
      description: 'Digital Marketing Intern at LrnX (July 2024)',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/50 to-muted/20"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-primary rounded-full opacity-10 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-secondary rounded-full opacity-10 blur-3xl animate-pulse delay-1000"></div>

      <div className="container relative mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-flex items-center px-4 py-2 bg-muted/50 rounded-full mb-6 backdrop-blur-sm border border-border/50">
            <span className="text-sm font-medium text-muted-foreground">Get to know me</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            About <span className="bg-gradient-primary bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Designing Solutions, Not Just Visuals - Crafting Digital Experiences with Purpose
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-20 items-center">
          {/* Profile Image Section */}
          <div className="flex justify-center animate-scale-in">
            <div className="relative group">
              {/* Animated background rings */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-primary opacity-20 blur-2xl animate-pulse group-hover:opacity-30 transition-opacity duration-500"></div>
              <div className="absolute -inset-2 rounded-3xl border border-white/10 animate-spin-slow"></div>
              
              {/* Main image container */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm border border-white/20">
                <img
                  src={krishnaProfile}
                  alt="Krishna Gupta"
                  className="w-80 h-96 lg:w-96 lg:h-[30rem] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-primary rounded-2xl opacity-80 animate-bounce delay-300 flex items-center justify-center">
                <Code className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-secondary rounded-xl opacity-80 animate-bounce delay-700 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-10 animate-slide-up">
            {/* Main Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-4xl font-bold text-foreground leading-tight">
                  Passionate Developer & 
                  <span className="block bg-gradient-primary bg-clip-text text-transparent">
                    Problem Solver
                  </span>
                </h3>
                <div className="w-20 h-1 bg-gradient-primary rounded-full"></div>
              </div>
              
              <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
                <p className="relative pl-4 border-l-2 border-primary/30">
                  Hello! I'm Krishna Gupta, a dedicated engineering student at Maharana Pratap Engineering College, 
                  Kanpur, set to graduate in 2026. My journey in technology is driven by an insatiable curiosity 
                  for frontend development and competitive programming.
                </p>
                <p className="relative pl-4 border-l-2 border-secondary/30">
                  With a solid foundation in HTML, CSS, Python, and Database Management Systems, I've been crafting 
                  digital experiences that are both visually appealing and functionally robust. My passion lies in 
                  solving complex problems through clean, efficient code.
                </p>
                <p className="relative pl-4 border-l-2 border-accent/30">
                  During my internship at LrnX as a Digital Marketing Intern in July 2024, I gained valuable insights 
                  into the intersection of technology and marketing, enhancing my understanding of user-centric design 
                  and digital strategies.
                </p>
                <p className="relative pl-4 border-l-2 border-muted/30">
                  When I'm not coding, you'll find me participating in competitive programming contests, constantly 
                  challenging myself to think outside the box and optimize solutions for maximum efficiency.
                </p>
              </div>
            </div>

            {/* Enhanced Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <Card 
                  key={index} 
                  className="group relative overflow-hidden border-0 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2"
                >
                  {/* Card background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-500" 
                       style={{backgroundImage: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--secondary)))`}}></div>
                  
                  <CardContent className="relative p-6 space-y-4">
                    {/* Icon with gradient background */}
                    <div className="relative">
                      <div className={`p-4 bg-gradient-to-br ${item.gradient} rounded-2xl w-fit shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <item.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-2">
                      <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    
                    {/* Hover effect line */}
                    <div className="absolute bottom-0 left-0 h-1 bg-gradient-primary w-0 group-hover:w-full transition-all duration-500"></div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-6 p-6 bg-muted/30 rounded-2xl backdrop-blur-sm border border-border/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">2026</div>
                <div className="text-sm text-muted-foreground">Graduation</div>
              </div>
              <div className="text-center border-x border-border/50">
                <div className="text-2xl font-bold text-secondary">5+</div>
                <div className="text-sm text-muted-foreground">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">1</div>
                <div className="text-sm text-muted-foreground">Internship</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;