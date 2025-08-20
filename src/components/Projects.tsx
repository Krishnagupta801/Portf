import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, ExternalLink, Users, Eye, Shield } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Real-Time Counting People',
      description: 'An advanced computer vision application that accurately counts people in real-time using machine learning algorithms. Features crowd density analysis and occupancy monitoring.',
      icon: Users,
      tags: ['Python', 'OpenCV', 'Machine Learning', 'Computer Vision'],
      features: [
        'Real-time people detection and counting',
        'Crowd density heatmap visualization',
        'Multi-camera support',
        'Automated alerts for capacity limits'
      ],
      github: '#',
      demo: '#',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Real-Time Face Mask Detection',
      description: 'AI-powered face mask detection system built during the pandemic to ensure safety compliance. Uses deep learning for accurate mask detection in various environments.',
      icon: Shield,
      tags: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning'],
      features: [
        'Real-time mask detection',
        'Multiple face recognition',
        'Compliance reporting',
        'Integration with security systems'
      ],
      github: '#',
      demo: '#',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Color Detection Using Python',
      description: 'Interactive color detection and analysis tool that identifies and categorizes colors from images or live video feed. Perfect for design and accessibility applications.',
      icon: Eye,
      tags: ['Python', 'OpenCV', 'NumPy', 'Color Science'],
      features: [
        'RGB and HSV color space analysis',
        'Real-time color picking',
        'Color palette generation',
        'Accessibility color checking'
      ],
      github: '#',
      demo: '#',
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured <span className="bg-gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcase of my technical skills and creative problem-solving abilities
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-vibrant transition-all duration-300 hover:-translate-y-2 group animate-scale-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-0">
                {/* Project Icon Header */}
                <div className={`h-32 bg-gradient-to-r ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20"></div>
                  <project.icon className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" />
                </div>

                <div className="p-6 space-y-6">
                  {/* Project Title */}
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-foreground">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-xs text-muted-foreground flex items-start">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 pt-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 group/btn hover:bg-foreground hover:text-background transition-all duration-300"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
                      Code
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in">
          <div className="bg-gradient-primary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Want to see more?</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              These are just a few highlights from my portfolio. I'm constantly working on new projects 
              and experimenting with emerging technologies.
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 hover:shadow-glow transition-all duration-300"
              onClick={() => window.open('https://github.com/Krishnagupta801', '_blank')}
            >
              <Github className="h-5 w-5 mr-2" />
              View All Projects on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;