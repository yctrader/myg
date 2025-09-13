import React from 'react';
import { useRouter } from '../hooks/useRouter';
import { useNotification } from '../contexts/NotificationContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { CheckCircle, Star, Users, Clock, Target } from 'lucide-react';

export function PlansPage() {
  const router = useRouter();
  const { showSuccess } = useNotification();

  const membershipPlans = [
    {
      name: 'Basic',
      price: '$29',
      period: '/month',
      description: 'Perfect for beginners',
      popular: false,
      color: 'border-gray-200',
      features: [
        'Access to gym equipment',
        'Locker room access',
        'Basic fitness assessment',
        'Mobile app access',
        'Community support',
        'Equipment tutorials'
      ],
      limitations: [
        'No personal training',
        'No group classes',
        'Standard hours only'
      ]
    },
    {
      name: 'Premium',
      price: '$59',
      period: '/month',
      description: 'Most popular choice',
      popular: true,
      color: 'border-primary',
      features: [
        'Everything in Basic',
        'Unlimited group fitness classes',
        'Personal trainer consultation (1/month)',
        'Nutrition guidance',
        'Progress tracking & analytics',
        'Priority booking',
        'Extended hours access',
        'Guest passes (2/month)'
      ],
      limitations: [
        'Limited personal training sessions'
      ]
    },
    {
      name: 'Elite',
      price: '$99',
      period: '/month',
      description: 'For serious athletes',
      popular: false,
      color: 'border-yellow-400',
      features: [
        'Everything in Premium',
        '4 personal training sessions/month',
        '24/7 gym access',
        'Specialized equipment access',
        'Recovery services (sauna, massage)',
        'Unlimited guest passes',
        'Dedicated locker',
        'Priority customer support',
        'Custom meal planning',
        'Body composition analysis'
      ],
      limitations: []
    }
  ];

  const handleSelectPlan = (planName: string) => {
    showSuccess('Plan selected!', `You selected the ${planName} plan. Redirecting to signup...`);
    setTimeout(() => {
      router.push('/signup');
    }, 1000);
  };

  const addOnServices = [
    {
      name: 'Personal Training',
      price: '$75',
      period: '/session',
      description: 'One-on-one training with certified trainers'
    },
    {
      name: 'Nutrition Coaching',
      price: '$45',
      period: '/month',
      description: 'Personalized meal plans and nutrition guidance'
    },
    {
      name: 'Group Classes',
      price: '$20',
      period: '/class',
      description: 'Join specialized fitness classes'
    },
    {
      name: 'Recovery Services',
      price: '$35',
      period: '/session',
      description: 'Massage therapy and recovery treatments'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="secondary" className="mb-4">
            Choose Your Perfect Plan
          </Badge>
          <h1 className="text-4xl lg:text-5xl mb-6">
            Flexible Membership Plans
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Whether you're just starting your fitness journey or you're a seasoned athlete, 
            we have the perfect plan to help you achieve your goals.
          </p>
          <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>5000+ Happy Members</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>24/7 Access Available</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>No Long-term Commitment</span>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Membership Plans</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              All plans include our core facilities and expert support. Choose the level that fits your lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {membershipPlans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? 'scale-105 shadow-2xl' : ''} ${plan.color}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="px-4 py-1 bg-primary text-primary-foreground">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8">
                  <div className="mb-4">
                    <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                    <CardDescription className="text-base">{plan.description}</CardDescription>
                  </div>
                  <div className="mb-6">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground text-lg">{plan.period}</span>
                  </div>
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => handleSelectPlan(plan.name)}
                  >
                    {plan.popular ? 'Start Free Trial' : 'Choose Plan'}
                  </Button>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-green-600">What's Included:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold mb-3 text-muted-foreground">Limitations:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-start gap-3">
                            <div className="h-4 w-4 rounded-full border border-muted-foreground flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              All plans include a 7-day free trial. Cancel anytime.
            </p>
            <Button variant="link" onClick={() => router.push('/contact')}>
              Need a custom plan? Contact us →
            </Button>
          </div>
        </div>
      </section>

      {/* Add-on Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4">Add-on Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enhance your membership with our premium services and specialized training options.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {addOnServices.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-2xl font-bold">{service.price}</span>
                    <span className="text-muted-foreground">{service.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Learn More
                  </Button>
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
            <p className="text-xl text-muted-foreground">
              Get answers to common questions about our membership plans.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "Can I change my plan anytime?",
                answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect at your next billing cycle."
              },
              {
                question: "Is there a contract or commitment?",
                answer: "No long-term contracts required. All our plans are month-to-month and you can cancel anytime."
              },
              {
                question: "What happens if I miss payments?",
                answer: "Your membership will be suspended after 7 days of missed payment. You can reactivate by updating your payment method."
              },
              {
                question: "Can I freeze my membership?",
                answer: "Yes, you can freeze your membership for up to 3 months per year for medical reasons or extended travel."
              },
              {
                question: "Are there family discounts available?",
                answer: "Yes! Families with 3+ members get 15% off their total membership costs. Contact us for details."
              }
            ].map((faq, index) => (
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
            <Button onClick={() => router.push('/contact')}>
              Still have questions? Contact us
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl mb-4">Ready to Start Your Fitness Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of members who have transformed their lives with GymPro.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary" 
              className="text-lg px-8"
              onClick={() => router.push('/signup')}
            >
              Start Free Trial
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              onClick={() => router.push('/contact')}
            >
              Schedule Tour
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}