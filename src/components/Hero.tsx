import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, ArrowDown, Code2, Trophy, Coffee, Download } from 'lucide-react';
import krishnaProfile from '@/assets/krishna-profile.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const achievements = [
    { icon: Code2, label: '50+ Projects', color: 'from-blue-500 to-cyan-500' },
    { icon: Trophy, label: '2+ Years', color: 'from-purple-500 to-pink-500' },
    { icon: Coffee, label: '1000+ Hours', color: 'from-orange-500 to-red-500' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Floating Geometric Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-primary rounded-full opacity-20 animate-float blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-secondary rounded-full opacity-30 animate-float blur-lg" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-soft-pink rounded-lg opacity-20 animate-float rotate-45" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-vibrant-orange rounded-full opacity-15 animate-float" style={{ animationDelay: '3s' }}></div>
        
        {/* Large Background Circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/5 to-transparent rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Enhanced Text Content */}
          <div className="space-y-8 animate-fade-in">
            {/* Status Badge */}
            <Badge className="bg-gradient-primary text-white px-4 py-2 text-sm font-medium w-fit">
              🚀 Available for opportunities
            </Badge>

            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  Hello, I'm{' '}
                  <span className="bg-gradient-primary bg-clip-text text-transparent relative">
                    Krishna
                    <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-primary rounded-full opacity-50"></div>
                  </span>
                </h1>
                <div className="relative">
                  <h2 className="text-2xl lg:text-4xl text-muted-foreground font-medium">
                    Frontend Developer &{' '}
                    <span className="bg-gradient-secondary bg-clip-text text-transparent font-bold">
                      Competitive Coder
                    </span>
                  </h2>
                </div>
              </div>

              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Engineering student specializing in modern frontend development and problem solving. 
                Passionate about creating{' '}
                <span className="text-primary font-semibold">beautiful</span>,{' '}
                <span className="text-primary font-semibold">functional</span> web applications.
              </p>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 hover:shadow-soft transition-all duration-300 hover:-translate-y-1 group"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`p-2 bg-gradient-to-r ${achievement.color} rounded-lg w-fit mb-2 group-hover:scale-110 transition-transform duration-300`}>
                    <achievement.icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-foreground">{achievement.label}</p>
                </div>
              ))}
            </div>

            {/* Enhanced Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={scrollToContact}
                className="bg-gradient-primary hover:shadow-vibrant transition-all duration-300 text-lg px-8 py-4 group hover:scale-105"
              >
                <Mail className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Get In Touch
              </Button>
              <Button 
                variant="outline" 
                asChild
                className="border-2 border-primary/20 bg-card/30 backdrop-blur-sm text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-lg px-8 py-4 hover:scale-105"
              >
                <a 
                  href="https://i.postimg.cc/s2Kknmcj/my-resume.png"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Download CV
                </a>
              </Button>
            </div>

            {/* Enhanced Social Links */}
            <div className="flex space-x-4">
              {[
                { icon: Github, href: 'https://github.com/Krishnagupta801', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/krishna-gupta-b28aa0250', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:guptakrishna5713@gmail.com', label: 'Email' },
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-xl bg-card/30 backdrop-blur-sm border border-border/30 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
                  title={social.label}
                >
                  <social.icon className="h-6 w-6 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-2 -right-2 w-3 h-3 bg-gradient-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Enhanced Profile Image Section */}
          <div className="flex justify-center lg:justify-end animate-scale-in">
            <div className="relative group">
              {/* Glowing Background */}
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-3xl opacity-20 scale-110 group-hover:opacity-30 transition-opacity duration-500"></div>
              
              {/* Main Profile Container */}
              <div className="relative">
                {/* Profile Image */}
                <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-vibrant group-hover:shadow-glow transition-all duration-500">
                  <img
                    src={krishnaProfile}
                    alt="Krishna Gupta"
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-gradient-secondary text-white px-6 py-3 rounded-full font-bold shadow-glow text-sm backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-300">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Available</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-card/80 backdrop-blur-sm border border-border/50 text-foreground px-6 py-3 rounded-xl shadow-soft group-hover:scale-110 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">2026</div>
                    <div className="text-xs text-muted-foreground">Graduate</div>
                  </div>
                </div>

                {/* Orbiting Icons */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="relative w-[480px] h-[480px]">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow animate-float opacity-80">
                      <Code2 className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-12 h-12 bg-gradient-secondary rounded-xl flex items-center justify-center shadow-glow animate-float opacity-80" style={{ animationDelay: '1s' }}>
                      <Trophy className="h-6 w-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center space-y-2">
          <p className="text-sm text-muted-foreground">Scroll to explore</p>
          <div className="animate-bounce">
            <ArrowDown className="h-6 w-6 text-muted-foreground mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;