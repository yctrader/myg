import React from 'react';
import { useRouter } from '../hooks/useRouter';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { 
  Users, 
  Award, 
  Heart, 
  Target, 
  Clock, 
  MapPin,
  Phone,
  Mail,
  Calendar,
  Star,
  CheckCircle
} from 'lucide-react';

export function AboutPage() {
  const router = useRouter();

  const stats = [
    { label: 'Happy Members', value: '5,000+', icon: Users },
    { label: 'Years of Excellence', value: '15+', icon: Award },
    { label: 'Certified Trainers', value: '50+', icon: Heart },
    { label: 'Success Stories', value: '2,500+', icon: Target }
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Head Trainer & Founder',
      experience: '15 years',
      specialization: 'Strength Training, Nutrition',
      bio: 'Sarah founded GymPro with a vision to make fitness accessible to everyone. Certified in multiple disciplines.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b550?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Mike Chen',
      role: 'Senior Personal Trainer',
      experience: '12 years',
      specialization: 'HIIT, Weight Loss',
      bio: 'Specializes in high-intensity training and has helped hundreds of members achieve their weight loss goals.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Emily Davis',
      role: 'Yoga & Wellness Coach',
      experience: '8 years',
      specialization: 'Yoga, Mindfulness, Recovery',
      bio: 'Brings a holistic approach to fitness, focusing on mental well-being alongside physical health.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'David Rodriguez',
      role: 'Sports Performance Coach',
      experience: '10 years',
      specialization: 'Athletic Performance, Injury Prevention',
      bio: 'Former professional athlete who helps members achieve peak performance and avoid injuries.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face'
    }
  ];

  const values = [
    {
      title: 'Community First',
      description: 'We believe in building a supportive community where everyone feels welcome and motivated.',
      icon: Users
    },
    {
      title: 'Excellence in Service',
      description: 'We strive to provide the highest quality equipment, facilities, and training.',
      icon: Award
    },
    {
      title: 'Health & Wellness',
      description: 'Your health is our priority. We focus on sustainable, long-term wellness.',
      icon: Heart
    },
    {
      title: 'Goal Achievement',
      description: 'We help you set realistic goals and provide the support to achieve them.',
      icon: Target
    }
  ];

  const timeline = [
    { year: '2009', event: 'GymPro Founded', description: 'Started with a single location and a vision to change lives.' },
    { year: '2012', event: 'First Expansion', description: 'Opened our second location due to growing demand.' },
    { year: '2015', event: 'Digital Innovation', description: 'Launched our mobile app and digital tracking systems.' },
    { year: '2018', event: 'Community Focus', description: 'Introduced community events and wellness programs.' },
    { year: '2021', event: '24/7 Access', description: 'Implemented round-the-clock access for premium members.' },
    { year: '2024', event: 'Tech Integration', description: 'Advanced AI-powered workout recommendations and tracking.' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">
                About GymPro
              </Badge>
              <h1 className="text-4xl lg:text-5xl">
                Transforming Lives Through
                <span className="text-primary block">Fitness Excellence</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                For over 15 years, GymPro has been more than just a gym. We're a community 
                dedicated to helping you achieve your fitness goals and live your healthiest life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => router.push('/signup')}>
                  Join Our Community
                </Button>
                <Button size="lg" variant="outline" onClick={() => router.push('/contact')}>
                  Schedule a Tour
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1721394747060-7cfc57104f88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBmYWNpbGl0eXxlbnwxfHx8fDE3NTc2OTI3OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern gym facility"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    <stat.icon className="h-8 w-8" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl mb-4">Our Story</h2>
              <p className="text-xl text-muted-foreground">
                From humble beginnings to a thriving fitness community
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                GymPro was born from a simple belief: fitness should be accessible, enjoyable, and transformative 
                for everyone. Founded in 2009 by Sarah Johnson, a certified trainer with a passion for helping 
                others, our journey began in a small converted warehouse with just a few pieces of equipment 
                and big dreams.
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                What started as a neighborhood gym quickly grew into something special. Word spread about our 
                personalized approach, supportive community, and results-driven programs. We weren't just 
                another gym – we were a place where members became family, where goals became achievements, 
                and where fitness became a lifestyle.
              </p>
              
              <p className="text-lg leading-relaxed">
                Today, GymPro continues to evolve while staying true to our core values. We've embraced 
                technology to enhance your experience, expanded our facilities to serve more members, and 
                built a team of world-class trainers. But our mission remains the same: to be your partner 
                in achieving lasting health and wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at GymPro
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                      <value.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our certified trainers and wellness experts are here to guide your fitness journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg overflow-hidden">
                <div className="aspect-square relative">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>Experience:</strong> {member.experience}</p>
                    <p><strong>Specialization:</strong> {member.specialization}</p>
                    <p className="text-xs leading-relaxed">{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Our Journey</h2>
            <p className="text-xl text-muted-foreground">
              Key milestones in our growth and evolution
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-primary rounded-full"></div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-16 bg-border mt-2"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-center space-x-3 mb-2">
                      <Badge variant="secondary">{item.year}</Badge>
                      <h3 className="font-semibold text-lg">{item.event}</h3>
                    </div>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">World-Class Facilities</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a complete fitness experience under one roof
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Strength Training Zone',
                description: 'Full range of free weights, machines, and functional training equipment',
                icon: Target
              },
              {
                title: 'Cardio Area',
                description: 'Latest treadmills, bikes, and ellipticals with entertainment systems',
                icon: Heart
              },
              {
                title: 'Group Fitness Studios',
                description: 'Spacious studios for yoga, HIIT, dance, and group classes',
                icon: Users
              },
              {
                title: 'Recovery Zone',
                description: 'Sauna, steam room, and massage therapy for optimal recovery',
                icon: Clock
              },
              {
                title: 'Locker Rooms',
                description: 'Premium amenities including showers, lockers, and changing areas',
                icon: MapPin
              },
              {
                title: 'Nutrition Bar',
                description: 'Healthy smoothies, snacks, and supplements to fuel your workouts',
                icon: Star
              }
            ].map((facility, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="pt-6 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    <facility.icon className="h-8 w-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{facility.title}</h3>
                  <p className="text-muted-foreground text-sm">{facility.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl mb-4">Ready to Join the GymPro Family?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Experience the difference that 15 years of expertise, community focus, 
            and dedication to excellence makes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="text-lg px-8"
              onClick={() => router.push('/signup')}
            >
              Start Your Journey
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => router.push('/contact')}
            >
              Visit Our Gym
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}