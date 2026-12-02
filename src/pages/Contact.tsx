import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { IconDialogueMatrix, IconVerifiedSeal } from "@/components/icons/JulishaIcons";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const track = searchParams.get("track");
    if (track === "diagnostic") {
      setFormData((prev) => ({
        ...prev,
        service: "ai-consulting",
        budget: "under-10k",
        message: prev.message || "I would like to book the 2-Week AI Readiness & Brand Architecture Discovery Sprint ($1,500 / KES 195,000).",
      }));
    } else if (track === "enterprise") {
      setFormData((prev) => ({
        ...prev,
        service: "custom-platforms",
        budget: "25k-50k",
        message: prev.message || "We are interested in scoping an Enterprise AI System / JURE POS deployment.",
      }));
    } else if (track === "growth") {
      setFormData((prev) => ({
        ...prev,
        service: "smart-agents",
        budget: "under-10k",
        message: prev.message || "I would like to configure a Track 1 Productized AI & Brand Growth retainer.",
      }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Save contact form submission to Supabase without .select().single()
      // so anonymous visitors pass the INSERT RLS policy without triggering SELECT RLS.
      const { error } = await supabase
        .from('contact_submissions')
        .insert([{
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          company: formData.company.trim() || null,
          phone: formData.phone.trim() || null,
          service: formData.service || null,
          budget: formData.budget || null,
          message: formData.message.trim(),
        }]);

      if (error) {
        console.error('Error saving contact submission:', error);
        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service: "",
        budget: "",
        message: "",
      });
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block p-3.5 glass-card-dark rounded-2xl mb-6">
              <IconDialogueMatrix className="w-8 h-8 text-[#FFD700]" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Let's Build Something <span className="text-[#FFD700]">Extraordinary</span> Together
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Ready to deploy autonomous AI, custom platforms, or executive brand strategy? Book your consultation below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 -mt-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <Card className="glass-card-light border-2">
                  <CardHeader>
                    <CardTitle className="text-3xl font-bold text-center mb-2">
                      Request a Free Consultation
                    </CardTitle>
                    <p className="text-muted-foreground text-center">
                      Tell us about your project and we'll get back to you within 24 hours
                    </p>
                  </CardHeader>
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => handleInputChange("name", e.target.value)}
                            placeholder="John Doe"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            placeholder="john@company.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company</Label>
                          <Input
                            id="company"
                            value={formData.company}
                            onChange={(e) => handleInputChange("company", e.target.value)}
                            placeholder="Your Company"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="service">Service of Interest</Label>
                          <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="smart-agents">Smart Agents</SelectItem>
                              <SelectItem value="conversational-ai">Conversational AI</SelectItem>
                              <SelectItem value="brand-management">Brand Management</SelectItem>
                              <SelectItem value="ai-consulting">AI Consulting & Discovery Sprint</SelectItem>
                              <SelectItem value="web-development">Web Development</SelectItem>
                              <SelectItem value="custom-platforms">Proprietary Platforms & JURE POS</SelectItem>
                              <SelectItem value="multiple">Multiple Services</SelectItem>
                              <SelectItem value="consultation">General Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="budget">Project Budget</Label>
                          <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget range" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="under-10k">Under $10,000</SelectItem>
                              <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                              <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                              <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                              <SelectItem value="over-100k">$100,000+</SelectItem>
                              <SelectItem value="discuss">Let's Discuss</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Project Details *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) => handleInputChange("message", e.target.value)}
                          placeholder="Tell us about your project, challenges, and goals..."
                          rows={5}
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={loading}
                        className="w-full btn-glass-gold text-lg py-6 min-h-[50px]"
                      >
                        {loading ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="space-y-8">
                {/* Contact Info Card */}
                <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-0">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-[#FFD700]">
                      Get in Touch
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-[#FFD700]/20 rounded-lg">
                        <Mail className="w-6 h-6 text-[#FFD700]" />
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="font-semibold mb-1">Email Us</h3>
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs">General Inquiries</span>
                          <a href="mailto:info@julishasolutions.com" className="text-gray-200 hover:text-[#FFD700] transition-colors">
                            info@julishasolutions.com
                          </a>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs">Business &amp; Partnership Inquiries</span>
                          <a href="mailto:marketing@julishasolutions.com" className="text-gray-200 hover:text-[#FFD700] transition-colors">
                            marketing@julishasolutions.com
                          </a>
                        </div>
                        <div className="text-sm">
                          <span className="text-gray-400 block text-xs">Privacy &amp; Legal Inquiries</span>
                          <a href="mailto:julishasolutions@gmail.com" className="text-gray-200 hover:text-[#FFD700] transition-colors">
                            julishasolutions@gmail.com
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-[#FFD700]/20 rounded-lg">
                        <Phone className="w-6 h-6 text-[#FFD700]" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Call or WhatsApp</h3>
                        <a href="tel:+254797886393" className="text-gray-300 hover:text-[#FFD700] transition-colors block">
                          +254 (797) 886-393
                        </a>
                        <p className="text-sm text-gray-400">Mon–Fri 8:00 AM – 5:00 PM EAT (UTC+3)</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-[#FFD700]/20 rounded-lg">
                        <MapPin className="w-6 h-6 text-[#FFD700]" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Headquarters</h3>
                        <p className="text-gray-300">Nairobi, Kenya</p>
                        <p className="text-sm text-gray-400">Serving East Africa &amp; Global Enterprises</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-[#FFD700]/20 rounded-lg">
                        <Clock className="w-6 h-6 text-[#FFD700]" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Response Time</h3>
                        <p className="text-gray-300">Within 24 hours</p>
                        <p className="text-sm text-gray-400">Usually much faster</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Why Choose Us */}
                <Card className="glass-card-light border-2 border-[#D97706]/30">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-lg mb-4 text-slate-900">Why Partner With Julisha Solutions?</h3>
                    <ul className="space-y-3 text-sm text-slate-700">
                      <li className="flex items-center gap-2.5">
                        <IconVerifiedSeal className="w-4 h-4 text-[#92400E] shrink-0" />
                        16 live deployments across 6 industries
                      </li>
                      <li className="flex items-center gap-2.5">
                        <IconVerifiedSeal className="w-4 h-4 text-[#92400E] shrink-0" />
                        2-Week Fixed-Scope Discovery Sprints
                      </li>
                      <li className="flex items-center gap-2.5">
                        <IconVerifiedSeal className="w-4 h-4 text-[#92400E] shrink-0" />
                        EU AI Act &amp; Kenya DPA governed architecture
                      </li>
                      <li className="flex items-center gap-2.5">
                        <IconVerifiedSeal className="w-4 h-4 text-[#92400E] shrink-0" />
                        Dedicated Nairobi &amp; global SLA support
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* CTA for Pricing & Scope Estimator */}
                <Card className="bg-gradient-to-br from-primary/5 to-background border-2">
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-lg mb-2">Need an Instant Ballpark?</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Compare our USD &amp; KES investment tracks or run the 2-step BrandWise Scope Estimator
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center">
                      <Button variant="outline" asChild className="min-h-[44px]">
                        <Link to="/pricing">View Pricing Tracks</Link>
                      </Button>
                      <Button variant="outline" asChild className="min-h-[44px]">
                        <Link to="/service-recommendations">Estimate Scope</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
