import React, { useState } from 'react';
import { useRouter } from '../hooks/useRouter';
import { useNotification } from '../contexts/NotificationContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CheckCircle, Star, Users, Trophy, Clock, Phone, Mail, MapPin } from 'lucide-react';

export function LandingPage() {
  const router = useRouter();
  const { showSuccess } = useNotification();
  const [trialForm, setTrialForm] = useState({
    name: '',
    email: '',
    phone: '',
    plan: '',
    preferredDate: '',
    message: ''
  });

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess('Trial booking submitted!', 'We will contact you soon to confirm your session.');
    setTrialForm({
      name: '',
      email: '',
      phone: '',
      plan: '',
      preferredDate: '',
      message: ''
    });
  };

  const membershipPlans = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      description: 'Perfect for beginners',
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Basic fitness assessment',
        'Mobile app access'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '$59',
      period: '/month',
      description: 'Most popular choice',
      features: [
        'Everything in Basic',
        'Group fitness classes',
        'Personal trainer consultation',
        'Nutrition guidance',
        'Progress tracking'
      ],
      popular: true
    },
    {
      name: 'Elite',
      price: '$99',
      period: '/month',
      description: 'For serious athletes',
      features: [
        'Everything in Premium',
        '2 personal training sessions/month',
        'Priority booking',
        'Specialized equipment access',
        'Recovery services'
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Executive',
      content: 'GymPro transformed my fitness journey. The trainers are amazing and the facilities are top-notch!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b550?w=64&h=64&fit=crop&crop=face'
    },
    {
      name: 'Mike Chen',
      role: 'Software Developer',
      content: 'Lost 30 pounds in 6 months. The personalized workout plans and nutrition guidance made all the difference.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face'
    },
    {
      name: 'Emily Davis',
      role: 'Teacher',
      content: 'Great community, excellent equipment, and flexible class schedules. Highly recommend!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  #1 Gym Management Platform
                </Badge>
                <h1 className="text-4xl lg:text-6xl">
                  Transform Your
                  <span className="text-primary block">Fitness Journey</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Join thousands of members who've achieved their fitness goals with our state-of-the-art facilities and expert guidance.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="text-lg px-8" 
                  onClick={() => router.push('/signup')}
                >
                  Start Free Trial
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8" 
                  onClick={() => router.push('/plans')}
                >
                  View Plans
                </Button>
              </div>
              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  <span>5000+ Members</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  <span>50+ Awards</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>24/7 Access</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1576491742123-735882d4ca7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwd29ya291dCUyMHBlb3BsZXxlbnwxfHx8fDE3NTc2ODM5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern gym interior"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-card p-6 rounded-xl shadow-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Trophy className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">95% Success Rate</div>
                    <div className="text-sm text-muted-foreground">Members reach their goals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl">Why Choose GymPro?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We provide everything you need to achieve your fitness goals with cutting-edge technology and expert support.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Users className="h-8 w-8" />,
                title: 'Expert Trainers',
                description: 'Certified professionals with years of experience to guide your fitness journey.'
              },
              {
                icon: <Trophy className="h-8 w-8" />,
                title: 'Modern Equipment',
                description: 'State-of-the-art fitness equipment regularly maintained for optimal performance.'
              },
              {
                icon: <Clock className="h-8 w-8" />,
                title: '24/7 Access',
                description: 'Work out on your schedule with round-the-clock gym access for members.'
              },
              {
                icon: <CheckCircle className="h-8 w-8" />,
                title: 'Progress Tracking',
                description: 'Advanced analytics to monitor your progress and optimize your workouts.'
              },
              {
                icon: <Star className="h-8 w-8" />,
                title: 'Group Classes',
                description: 'Diverse range of group fitness classes led by experienced instructors.'
              },
              {
                icon: <Phone className="h-8 w-8" />,
                title: 'Mobile App',
                description: 'Comprehensive mobile app for booking, tracking, and managing your fitness.'
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl">Choose Your Plan</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Flexible membership options designed to fit your lifestyle and fitness goals.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {membershipPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'border-primary shadow-2xl scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="px-4 py-1">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full mt-6" 
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => router.push('/signup')}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trial Booking Form */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl">Book Your Free Trial</h2>
                <p className="text-lg text-muted-foreground">
                  Experience our facilities and meet our trainers before committing to a membership. 
                  No strings attached, no hidden fees.
                </p>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1750698545009-679820502908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjB0cmFpbmVyJTIwY29hY2hpbmclMjBjbGllbnR8ZW58MXx8fHwxNzU3NjkxNzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Gym trainer coaching client"
                  className="rounded-lg w-full h-64 object-cover"
                />
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Schedule Your Trial</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll contact you to schedule your free trial session.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleTrialSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={trialForm.name}
                          onChange={(e) => setTrialForm({ ...trialForm, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={trialForm.email}
                          onChange={(e) => setTrialForm({ ...trialForm, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={trialForm.phone}
                        onChange={(e) => setTrialForm({ ...trialForm, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="plan">Interested Plan</Label>
                        <Select value={trialForm.plan} onValueChange={(value) => setTrialForm({ ...trialForm, plan: value })}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a plan" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="basic">Basic</SelectItem>
                            <SelectItem value="premium">Premium</SelectItem>
                            <SelectItem value="elite">Elite</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="date">Preferred Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={trialForm.preferredDate}
                          onChange={(e) => setTrialForm({ ...trialForm, preferredDate: e.target.value })}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Additional Notes (Optional)</Label>
                      <Textarea
                        id="message"
                        placeholder="Any specific goals or questions you'd like to discuss..."
                        value={trialForm.message}
                        onChange={(e) => setTrialForm({ ...trialForm, message: e.target.value })}
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      Book Free Trial
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl">What Our Members Say</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real stories from real people who transformed their lives at GymPro.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <ImageWithFallback
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">G</span>
                </div>
                <span className="font-bold text-xl">GymPro</span>
              </div>
              <p className="text-muted-foreground">
                Transform your fitness journey with our state-of-the-art facilities and expert guidance.
              </p>
              <div className="flex space-x-4">
                <Button size="icon" variant="ghost">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost">
                  <Mail className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost">
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="space-y-4">
              <h4>Quick Links</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">About Us</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Our Trainers</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Classes</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Facilities</a>
              </div>
            </div>
            <div className="space-y-4">
              <h4>Membership</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Plans & Pricing</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Corporate Membership</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Student Discounts</a>
                <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors">Gift Cards</a>
              </div>
            </div>
            <div className="space-y-4">
              <h4>Contact Info</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>123 Fitness Street</p>
                <p>New York, NY 10001</p>
                <p>(555) 123-4567</p>
                <p>info@gympro.com</p>
              </div>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 GymPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}