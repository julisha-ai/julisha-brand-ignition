
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "./components/Layout";
import Analytics from "./components/Analytics";
import RouteLifecycleGuard from "./components/RouteLifecycleGuard";
import { FestiveThemeProvider } from "./components/festive/FestiveThemeProvider";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import BlogPublic from "./pages/BlogPublic";
import BlogPost from "./pages/BlogPost";
import BlogEditor from "./pages/BlogEditor";
import Services from "./pages/services";
import ServicePage from "./pages/services/[slug]";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import BlogManagement from "./pages/admin/BlogManagement";
import ContactManagement from "./pages/admin/ContactManagement";
import NewsletterManagement from "./pages/admin/NewsletterManagement";
import LeadsManagement from "./pages/admin/LeadsManagement";
import AIContentStudio from "./pages/admin/AIContentStudio";
import PasswordReset from "./pages/PasswordReset";
import NotFound from "./pages/NotFound";
import BrandWise from "./pages/ServiceRecommendations";
import DigitalHomeSnapshot from "./pages/DigitalHomeSnapshot";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import AIEthics from "./pages/AIEthics";
import DPA from "./pages/DPA";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <FestiveThemeProvider>
            <RouteLifecycleGuard />
            <Analytics />
            <Layout>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/blog" element={<BlogPublic />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/service-recommendations" element={<BrandWise />} />
                <Route path="/brandwise/digital-home-snapshot" element={<DigitalHomeSnapshot />} />
                <Route path="/digital-home-audit" element={<DigitalHomeSnapshot />} />
                
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServicePage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/password-reset" element={<PasswordReset />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/blog" element={<BlogManagement />} />
                <Route path="/admin/blog/new" element={<BlogEditor />} />
                <Route path="/admin/blog/edit/:id" element={<BlogEditor />} />
                <Route path="/admin/blog/ai-studio" element={<AIContentStudio />} />
                <Route path="/admin/contacts" element={<ContactManagement />} />
                <Route path="/admin/newsletter" element={<NewsletterManagement />} />
                <Route path="/admin/leads" element={<LeadsManagement />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/ai-ethics" element={<AIEthics />} />
                <Route path="/dpa" element={<DPA />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </FestiveThemeProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
