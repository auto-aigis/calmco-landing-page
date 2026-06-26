"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  MessageSquare,
  Brain,
  FileText,
  ArrowRight,
  Check,
  AlertTriangle,
  Sparkles,
  BookOpen,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FaqItem {
  question: string;
  answer: string;
}

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features: Feature[] = [
    {
      icon: <Sparkles className="h-6 w-6 text-indigo-600" />,
      title: "AI Message Rewriting",
      description:
        "Paste your draft message and get an instant rewrite that is calm, factual, and legally neutral. Remove emotional triggers before they escalate conflict.",
    },
    {
      icon: <AlertTriangle className="h-6 w-6 text-indigo-600" />,
      title: "Manipulation Detection",
      description:
        "Flag incoming messages for gaslighting, guilt-tripping, and other manipulation tactics. Know exactly what you are dealing with.",
    },
    {
      icon: <BookOpen className="h-6 w-6 text-indigo-600" />,
      title: "Response Templates",
      description:
        "Access pre-built templates for common custody scenarios like schedule changes, medical decisions, and school events.",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-indigo-600" />,
      title: "Sentiment-Scored Logs",
      description:
        "Every message gets a sentiment score. Build a communication log you can share with your attorney to demonstrate patterns.",
    },
    {
      icon: <Shield className="h-6 w-6 text-indigo-600" />,
      title: "Legal-Ready Documentation",
      description:
        "Export your communication history in attorney-friendly formats. Track tone patterns over time for custody proceedings.",
    },
    {
      icon: <Brain className="h-6 w-6 text-indigo-600" />,
      title: "Learning AI",
      description:
        "CalmCo learns your communication style and your co-parent's triggers, delivering increasingly personalized rewrites over time.",
    },
  ];

  const steps: Step[] = [
    {
      number: "01",
      title: "Paste Your Message",
      description:
        "Write what you actually want to say — raw emotions and all. Paste it into CalmCo.",
      icon: <MessageSquare className="h-8 w-8 text-indigo-600" />,
    },
    {
      number: "02",
      title: "AI Rewrites It",
      description:
        "Our AI strips emotional triggers, removes legally risky language, and preserves your intent in a calm, factual tone.",
      icon: <Brain className="h-8 w-8 text-indigo-600" />,
    },
    {
      number: "03",
      title: "Send with Confidence",
      description:
        "Copy the rewritten message and send it. No more regret, no more escalation, no more expensive legal fallout.",
      icon: <FileText className="h-8 w-8 text-indigo-600" />,
    },
  ];

  const pricingTiers: PricingTier[] = [
    {
      name: "Starter",
      price: "$9",
      period: "/month",
      description: "For parents just getting started with better communication.",
      features: [
        "20 message rewrites per month",
        "Basic manipulation detection",
        "5 response templates",
        "30-day communication log",
        "Email support",
      ],
      highlighted: false,
      cta: "Get Started",
    },
    {
      name: "Pro",
      price: "$24",
      period: "/month",
      description: "For parents navigating active custody situations.",
      features: [
        "Unlimited message rewrites",
        "Advanced manipulation detection",
        "All response templates",
        "Unlimited communication log",
        "Sentiment scoring & trends",
        "Attorney export reports",
        "Priority support",
      ],
      highlighted: true,
      cta: "Get Started",
    },
    {
      name: "Legal",
      price: "$49",
      period: "/month",
      description: "For high-conflict situations with legal proceedings.",
      features: [
        "Everything in Pro",
        "Real-time coaching mode",
        "Attorney collaboration portal",
        "Court-ready documentation",
        "Pattern analysis reports",
        "Phone support",
        "Dedicated account manager",
      ],
      highlighted: false,
      cta: "Get Started",
    },
  ];

  const faqItems: FaqItem[] = [
    {
      question: "Is my data private and secure?",
      answer:
        "Absolutely. CalmCo uses end-to-end encryption for all messages. We never share your data with third parties. Your communications are stored securely and only accessible by you.",
    },
    {
      question: "Can the rewritten messages be used in court?",
      answer:
        "CalmCo helps you write better messages, but the communication logs and sentiment reports can be shared with your attorney as supporting documentation for custody proceedings.",
    },
    {
      question: "How is this different from ChatGPT?",
      answer:
        "CalmCo is purpose-built for co-parenting communication. Our AI understands custody law nuances, common manipulation tactics, and the specific dynamics of high-conflict co-parenting. It also maintains a scored log and provides attorney-ready exports.",
    },
    {
      question: "What if my co-parent finds out I use this?",
      answer:
        "There is nothing wrong with choosing to communicate more calmly. CalmCo does not add watermarks or identifiers to rewritten messages. Many family therapists recommend similar approaches to de-escalation.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes. All plans are month-to-month with no long-term contracts. You can cancel anytime from your account settings and retain access until the end of your billing period.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Shield className="h-7 w-7 text-indigo-600" />
              <span className="text-xl font-bold text-gray-900">CalmCo</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Pricing
              </a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                FAQ
              </a>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <a href="/login">
                <Button variant="ghost" className="text-sm">
                  Sign In
                </Button>
              </a>
              <a href="/register">
                <Button className="text-sm bg-indigo-600 hover:bg-indigo-700">
                  Get Started
                </Button>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
            <a href="#features" className="block text-sm text-gray-600 py-2">
              Features
            </a>
            <a href="#how-it-works" className="block text-sm text-gray-600 py-2">
              How It Works
            </a>
            <a href="#pricing" className="block text-sm text-gray-600 py-2">
              Pricing
            </a>
            <a href="#faq" className="block text-sm text-gray-600 py-2">
              FAQ
            </a>
            <Separator />
            <div className="flex flex-col gap-2 pt-2">
              <a href="/login">
                <Button variant="ghost" className="w-full text-sm">
                  Sign In
                </Button>
              </a>
              <a href="/register">
                <Button className="w-full text-sm bg-indigo-600 hover:bg-indigo-700">
                  Get Started
                </Button>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 text-indigo-700 bg-indigo-50 border-indigo-100">
              AI-Powered Co-Parenting Communication
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-tight">
              AI that rewrites your co-parenting messages{" "}
              <span className="text-indigo-600">before you hit send</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Stop sending messages you{"'"}ll regret. CalmCo{"'"}s AI transforms emotionally charged texts into calm,
              factual, legally neutral communication — saving you thousands in attorney fees and protecting your
              custody case.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/register">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-base px-8 py-6">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <a href="#how-it-works">
                <Button size="lg" variant="outline" className="text-base px-8 py-6">
                  See How It Works
                </Button>
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required. 5 free rewrites to start.</p>
          </div>

          {/* Demo Card */}
          <div className="mt-16 max-w-3xl mx-auto">
            <Card className="shadow-xl border-gray-200 overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 w-2 rounded-full bg-red-400" />
                      <span className="text-xs font-medium text-red-600 uppercase tracking-wide">Your Draft</span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {"\""}You ALWAYS do this. You never stick to the schedule and I{"'"}m sick of it. The kids were
                      waiting for an hour. You{"'"}re a terrible parent and my lawyer is going to hear about this.{"\""}
                    </p>
                  </div>
                  <div className="p-6 bg-green-50/50">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 w-2 rounded-full bg-green-400" />
                      <span className="text-xs font-medium text-green-600 uppercase tracking-wide">
                        CalmCo Rewrite
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {"\""}Hi — the kids were ready for pickup at 3pm per our agreement and waited until 4pm. Could you
                      please confirm pickups 30 minutes in advance going forward? I{"'"}ll document this schedule
                      change for our records.{"\""}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-gray-900">190K+</p>
              <p className="text-sm text-gray-600 mt-1">Parents need this daily</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">$5,000+</p>
              <p className="text-sm text-gray-600 mt-1">Avg saved in legal fees</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">87%</p>
              <p className="text-sm text-gray-600 mt-1">Conflict reduction</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">{"<"}2s</p>
              <p className="text-sm text-gray-600 mt-1">Average rewrite time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4 text-indigo-700 bg-indigo-50">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Everything you need to communicate without conflict
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Purpose-built AI for the unique challenges of co-parenting communication.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-gray-200 hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center mb-2">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4 text-indigo-700 bg-indigo-50">
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Three steps to better communication
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              From emotional reaction to thoughtful response in seconds.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                <div className="inline-flex h-16 w-16 rounded-full bg-indigo-100 items-center justify-center mb-6">
                  {step.icon}
                </div>
                <div className="absolute top-0 left-4 text-6xl font-bold text-indigo-100 -z-10">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4 text-indigo-700 bg-indigo-50">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Costs less than a single hour with your attorney
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Choose the plan that fits your situation. Cancel anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative ${
                  tier.highlighted
                    ? "border-indigo-600 border-2 shadow-lg scale-105"
                    : "border-gray-200"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-indigo-600 text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                  <div className="pt-4">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-500">{tier.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a href="/register" className="w-full">
                    <Button
                      className={`w-full ${
                        tier.highlighted
                          ? "bg-indigo-600 hover:bg-indigo-700"
                          : ""
                      }`}
                      variant={tier.highlighted ? "default" : "outline"}
                    >
                      {tier.cta}
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / Quote Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <MessageSquare className="h-10 w-10 text-indigo-200 mx-auto mb-6" />
          <blockquote className="text-xl sm:text-2xl text-white font-medium leading-relaxed">
            {"\""}I used to spend 45 minutes crafting a response to my ex, terrified I{"'"}d say something that would
            be used against me. Now I paste it in CalmCo, get a perfect rewrite in 2 seconds, and move on with my
            day. My attorney noticed the difference immediately.{"\""}
          </blockquote>
          <p className="mt-6 text-indigo-200">— Sarah M., mother of two, using CalmCo for 3 months</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4 text-indigo-700 bg-indigo-50">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Frequently asked questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={`faq-${index}`} value={`faq-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Stop letting emotions write your messages
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
            Join thousands of parents who communicate better, fight less, and protect their custody cases with
            CalmCo.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/register">
              <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-base px-8 py-6">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            5 free rewrites included. No credit card required.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-indigo-600" />
              <span className="text-lg font-bold text-gray-900">CalmCo</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <a href="#features" className="hover:text-gray-900 transition-colors">
                Features
              </a>
              <a href="#pricing" className="hover:text-gray-900 transition-colors">
                Pricing
              </a>
              <a href="#faq" className="hover:text-gray-900 transition-colors">
                FAQ
              </a>
              <a href="/login" className="hover:text-gray-900 transition-colors">
                Sign In
              </a>
            </div>
            <p className="text-sm text-gray-500">
              © 2024 CalmCo. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}