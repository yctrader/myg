import React, { useState } from 'react';
import { useRouter } from '../hooks/useRouter';
import { useNotification } from '../contexts/NotificationContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Calendar,
  MessageSquare,
  Users,
  Car,
  Wifi,
  Coffee
} from 'lucide-react';

export function ContactPage() {
  const router = useRouter();
  const { showSuccess } = useNotification();
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email',
    reason: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess('Message sent!', 'We will get back to you within 24 hours.');
    setContactForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      preferredContact: 'email',
      reason: ''
    });
  };

  const locations = [
    {
      name: 'Downtown Main Branch',
      address: '123 Fitness Street, Downtown, NY 10001',
      phone: '(555) 123-4567',
      email: 'downtown@gympro.com',
      hours: {
        weekdays: '5:00 AM - 11:00 PM',
        saturday: '6:00 AM - 10:00 PM',
        sunday: '7:00 AM - 9:00 PM'
      },
      features: ['24/7 Access', 'Full Equipment', 'Group Classes', 'Personal Training']
    },
    {
      name: 'Westside Branch',
      address: '456 Health Avenue, Westside, NY 10002',
      phone: '(555) 234-5678',
      email: 'westside@gympro.com',
      hours: {
        weekdays: '5:30 AM - 10:30 PM',
        saturday: '6:30 AM - 9:30 PM',
        sunday: '7:30 AM - 8:30 PM'
      },
      features: ['Swimming Pool', 'Spa Services', 'Yoga Studio', 'Nutrition Bar']
    }
  ];

  const faqs = [
    {
      question: 'What are your membership rates?',
      answer: 'Our memberships start at $29/month for Basic, $59/month for Premium, and $99/month for Elite. All plans include a 7-day free trial.'
    },
    {
      question: 'Do you offer personal training?',
      answer: 'Yes! We have certified personal trainers available. Premium members get 1 session per month, Elite members get 4 sessions per month.'
    },
    {
      question: 'Can I freeze my membership?',
      answer: 'Yes, you can freeze your membership for up to 3 months per year for medical reasons or extended travel.'
    },
    {
      question: 'What equipment do you have?',
      answer: 'We have a complete range of cardio equipment, free weights, machines, functional training areas, and specialized equipment for all fitness levels.'
    },
    {
      question: 'Do you offer group classes?',
      answer: 'Yes! We offer yoga, HIIT, spinning, dance fitness, and more. Premium and Elite members have unlimited access to group classes.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            Get in Touch
          </Badge>
          <h1 className="text-4xl lg:text-5xl mb-6">
            Contact GymPro
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Have questions about membership, classes, or facilities? We're here to help! 
            Reach out to us and we'll get back to you within 24 hours.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>Quick Response</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>Expert Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Tour Scheduling</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Send us a Message
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="reason">Reason for Contact</Label>
                      <Select value={contactForm.reason} onValueChange={(value) => setContactForm({ ...contactForm, reason: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="membership">Membership Inquiry</SelectItem>
                          <SelectItem value="tour">Schedule a Tour</SelectItem>
                          <SelectItem value="personal-training">Personal Training</SelectItem>
                          <SelectItem value="group-classes">Group Classes</SelectItem>
                          <SelectItem value="support">Customer Support</SelectItem>
                          <SelectItem value="partnership">Business Partnership</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="preferred-contact">Preferred Contact Method</Label>
                      <Select value={contactForm.preferredContact} onValueChange={(value) => setContactForm({ ...contactForm, preferredContact: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Phone</SelectItem>
                          <SelectItem value="text">Text Message</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      placeholder="Brief description of your inquiry"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry, goals, or questions..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="min-h-32"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Quick Contact</CardTitle>
                  <CardDescription>
                    Get in touch with us directly through these channels
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Call Us</p>
                      <p className="text-sm text-muted-foreground">(555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email Us</p>
                      <p className="text-sm text-muted-foreground">info@gympro.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Support Hours</p>
                      <p className="text-sm text-muted-foreground">Mon-Fri: 6AM-10PM</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Office Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-muted-foreground">6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-muted-foreground">7:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-muted-foreground">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground">
                      <strong>24/7 Access:</strong> Available for Premium and Elite members
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="shadow-lg border-orange-200 dark:border-orange-800">
                <CardHeader>
                  <CardTitle className="text-orange-600 dark:text-orange-400">Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">For urgent matters or emergencies during gym hours:</p>
                  <p className="font-medium">(555) 911-HELP</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Available 24/7 for safety and security issues
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Our Locations</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Visit us at any of our convenient locations throughout the city
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {locations.map((location, index) => (
              <Card key={index} className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    {location.name}
                  </CardTitle>
                  <CardDescription>{location.address}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium mb-1">Contact</p>
                      <p className="text-muted-foreground">{location.phone}</p>
                      <p className="text-muted-foreground">{location.email}</p>
                    </div>
                    <div>
                      <p className="font-medium mb-1">Hours</p>
                      <p className="text-muted-foreground">Mon-Fri: {location.hours.weekdays}</p>
                      <p className="text-muted-foreground">Sat: {location.hours.saturday}</p>
                      <p className="text-muted-foreground">Sun: {location.hours.sunday}</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="font-medium mb-2">Features</p>
                    <div className="flex flex-wrap gap-2">
                      {location.features.map((feature, featureIndex) => (
                        <Badge key={featureIndex} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2 pt-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      Get Directions
                    </Button>
                    <Button size="sm" className="flex-1" onClick={() => router.push('/signup')}>
                      Schedule Tour
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions. Can't find what you're looking for? Send us a message!
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Still have questions?
            </p>
            <Button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              Send us a Message
            </Button>
          </div>
        </div>
      </section>

      {/* Visit Us Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl mb-4">Visit GymPro Today</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Experience our facilities firsthand with a free tour and trial workout. 
            No commitment required!
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            {[
              { icon: Car, title: 'Free Parking', description: 'Ample parking available at all locations' },
              { icon: Wifi, title: 'Free WiFi', description: 'Stay connected during your visit' },
              { icon: Coffee, title: 'Refreshments', description: 'Complimentary water and snacks' }
            ].map((amenity, index) => (
              <div key={index} className="text-center">
                <amenity.icon className="h-8 w-8 mx-auto mb-2 opacity-90" />
                <h3 className="font-semibold mb-1">{amenity.title}</h3>
                <p className="text-sm opacity-75">{amenity.description}</p>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="text-lg px-8"
              onClick={() => router.push('/signup')}
            >
              Schedule Free Tour
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Contact Us Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}