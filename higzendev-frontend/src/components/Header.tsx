
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Info,
  Briefcase,
  Package,
  PenLine,
  Factory,
  FileText,
  CalendarDays,
  Users,
  BookOpen,
  Rocket,
  UserCircle,
  FolderGit2,
  LayoutGrid,
  Code2,
  Smartphone,
  Palette,
  Cloud,
  Database,
  ShoppingCart,
  ShieldCheck,
  Lightbulb,
  Cpu,
  GitBranch,
  Activity,
  Compass,
  UserPlus,
  Layers,
  Award,
  Wrench,
} from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const serviceMenuItems = [
  { label: 'All Services', path: '/services', icon: LayoutGrid, color: 'text-primary', bg: 'bg-primary/10 group-hover:bg-primary/20' },
  { label: 'Web Development', path: '/services/web-development', icon: Code2, color: 'text-blue-500 dark:text-blue-400', bg: 'bg-blue-500/10 group-hover:bg-blue-500/20' },
  { label: 'Mobile App Dev', path: '/services/mobile-app-development', icon: Smartphone, color: 'text-emerald-500 dark:text-emerald-400', bg: 'bg-emerald-500/10 group-hover:bg-emerald-500/20' },
  { label: 'AI Development', path: '/services/ai-development', icon: Lightbulb, color: 'text-amber-500 dark:text-amber-400', bg: 'bg-amber-500/10 group-hover:bg-amber-500/20' },
  { label: 'UI/UX Design', path: '/services/ui-ux-design', icon: Palette, color: 'text-pink-500 dark:text-pink-400', bg: 'bg-pink-500/10 group-hover:bg-pink-500/20' },
  { label: 'Cloud Solutions', path: '/services/cloud-solutions', icon: Cloud, color: 'text-cyan-500 dark:text-cyan-400', bg: 'bg-cyan-500/10 group-hover:bg-cyan-500/20' },
  { label: 'DevOps', path: '/services/devops', icon: GitBranch, color: 'text-orange-500 dark:text-orange-400', bg: 'bg-orange-500/10 group-hover:bg-orange-500/20' },
  { label: 'SRE', path: '/services/sre', icon: Activity, color: 'text-teal-500 dark:text-teal-400', bg: 'bg-teal-500/10 group-hover:bg-teal-500/20' },
  { label: 'Database Management', path: '/services/database-management', icon: Database, color: 'text-indigo-500 dark:text-indigo-400', bg: 'bg-indigo-500/10 group-hover:bg-indigo-500/20' },
  { label: 'E-commerce', path: '/services/ecommerce', icon: ShoppingCart, color: 'text-rose-500 dark:text-rose-400', bg: 'bg-rose-500/10 group-hover:bg-rose-500/20' },
  { label: 'Custom CMS', path: '/services/custom-cms', icon: FileText, color: 'text-violet-500 dark:text-violet-400', bg: 'bg-violet-500/10 group-hover:bg-violet-500/20' },
  { label: 'QA & Testing', path: '/services/qa-testing', icon: ShieldCheck, color: 'text-green-500 dark:text-green-400', bg: 'bg-green-500/10 group-hover:bg-green-500/20' },
  { label: 'Embedded Systems', path: '/services/embedded-system-design', icon: Cpu, color: 'text-sky-500 dark:text-sky-400', bg: 'bg-sky-500/10 group-hover:bg-sky-500/20' },
  { label: 'IT Consulting', path: '/services/it-consulting', icon: Compass, color: 'text-purple-500 dark:text-purple-400', bg: 'bg-purple-500/10 group-hover:bg-purple-500/20' },
  { label: 'Staff Augmentation', path: '/services/staff-augmentation', icon: UserPlus, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/10 group-hover:bg-blue-500/20' },
  { label: 'Managed Applications', path: '/services/managed-applications', icon: Layers, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10 group-hover:bg-emerald-500/20' },
  { label: 'Professional Services', path: '/services/professional-services', icon: Wrench, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10 group-hover:bg-amber-500/20' },
  { label: 'Brand Promotion', path: '/brand-promotion', icon: Award, color: 'text-fuchsia-500 dark:text-fuchsia-400', bg: 'bg-fuchsia-500/10 group-hover:bg-fuchsia-500/20' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [servicesMenuValue, setServicesMenuValue] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string, exact: boolean = false) => {
    return exact ? currentPath === path : currentPath.startsWith(path);
  };

  const navItemClass = (path: string, exact: boolean = false) => {
    const active = isActive(path, exact);
    return `relative transition-all duration-300 font-semibold px-2 py-1 ${isScrolled ? 'text-sm' : 'text-base'} ${active ? 'text-primary after:content-[""] after:absolute after:-bottom-1.5 after:left-0 after:w-full after:h-[2px] after:bg-primary after:rounded-full' : 'text-foreground/80 hover:text-primary after:content-[""] after:absolute after:-bottom-1.5 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[2px] after:bg-primary after:rounded-full after:transition-all after:duration-300 hover:after:w-full'}`;
  };

  const isAboutActive = currentPath.startsWith('/about');
  const isServicesActive =
    currentPath.startsWith('/services') || currentPath === '/brand-promotion';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsAboutOpen(false);
    setIsServicesOpen(false);
    setServicesMenuValue('');
  }, [currentPath]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleAbout = () => setIsAboutOpen(!isAboutOpen);
  const toggleServices = () => setIsServicesOpen(!isServicesOpen);

  const navigateToTop = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
    setIsAboutOpen(false);
    setIsServicesOpen(false);
    setServicesMenuValue('');
  };

  return (
    <header 
      className={`sticky top-0 z-50 text-foreground border-b border-border/50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-[#1a1a1a]/95 backdrop-blur-lg py-2 shadow-md shadow-black/5 dark:shadow-black/40' 
          : 'bg-white/95 dark:bg-[#1a1a1a] backdrop-blur-sm py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2.5">
            <div className={`transition-all duration-300 rounded-xl bg-white p-1 flex items-center justify-center shadow-md ${isScrolled ? 'h-9 w-9' : 'h-11 w-11'}`}>
              <img 
                src="/images/higzendev-logo.webp" 
                alt="HigzenDev Logo" 
                className="h-full w-full object-contain"
              />
            </div>
            <span className={`font-bold transition-all duration-300 ${isScrolled ? 'text-xl' : 'text-2xl'}`}>
              <span className="text-foreground">Higzen</span>
              <span className="text-blue-500">Dev</span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 ml-16">
          <button onClick={() => navigateToTop('/')} className={navItemClass('/', true)}>Home</button>
          
          {/* About Dropdown */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                 <NavigationMenuTrigger className={`relative bg-transparent hover:bg-primary/20 hover:text-primary focus:bg-primary/20 focus:text-primary data-[state=open]:bg-primary/20 data-[state=open]:text-primary font-semibold border-none px-2 py-1 rounded-md transition-all duration-300 ${isScrolled ? 'text-sm' : 'text-base'} ${isAboutActive ? 'text-primary after:content-[""] after:absolute after:-bottom-1.5 after:left-1/2 after:-translate-x-1/2 after:w-[calc(100%-16px)] after:h-[2px] after:bg-primary after:rounded-full' : ''}`}>
                   <span className="flex items-center">
                     About
                   </span>
                 </NavigationMenuTrigger>
                  <NavigationMenuContent className="min-w-[220px] z-[100] bg-white dark:bg-transparent">
                    <ul className="p-2 space-y-1">
                      <li>
                        <button onClick={() => navigateToTop('/about')} className="flex items-center gap-3 w-full text-left px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white rounded-lg transition-all duration-200 font-medium text-sm group">
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors shrink-0">
                            <Users className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                          </div>
                          <span>About Us</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigateToTop('/about/story')} className="flex items-center gap-3 w-full text-left px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white rounded-lg transition-all duration-200 font-medium text-sm group">
                          <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors shrink-0">
                            <BookOpen className="h-4 w-4 text-purple-500 dark:text-purple-400" />
                          </div>
                          <span>Our Story</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigateToTop('/about/founder')} className="flex items-center gap-3 w-full text-left px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white rounded-lg transition-all duration-200 font-medium text-sm group">
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors shrink-0">
                            <UserCircle className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                          </div>
                          <span>About Founder</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigateToTop('/about/team')} className="flex items-center gap-3 w-full text-left px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white rounded-lg transition-all duration-200 font-medium text-sm group">
                          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                            <Users className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                          </div>
                          <span>Meet The Team</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigateToTop('/careers')} className="flex items-center gap-3 w-full text-left px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white rounded-lg transition-all duration-200 font-medium text-sm group">
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors shrink-0">
                            <Rocket className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
                          </div>
                          <span>Careers</span>
                        </button>
                      </li>
                      <li>
                        <button onClick={() => navigateToTop('/blog')} className="flex items-center gap-3 w-full text-left px-3 py-2 text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white rounded-lg transition-all duration-200 font-medium text-sm group">
                          <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center group-hover:bg-pink-500/20 transition-colors shrink-0">
                            <PenLine className="h-4 w-4 text-pink-500 dark:text-pink-400" />
                          </div>
                          <span>Blog & Articles</span>
                        </button>
                      </li>
                    </ul>
                  </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          
          {/* Services Dropdown (Hover opens all services, Click opens /services) */}
          <NavigationMenu value={servicesMenuValue} onValueChange={setServicesMenuValue}>
            <NavigationMenuList>
              <NavigationMenuItem value="services">
                <NavigationMenuTrigger
                  onClick={() => navigateToTop('/services')}
                  className={`relative bg-transparent hover:bg-primary/20 hover:text-primary focus:bg-primary/20 focus:text-primary data-[state=open]:bg-primary/20 data-[state=open]:text-primary font-semibold border-none px-2 py-1 rounded-md transition-all duration-300 ${isScrolled ? 'text-sm' : 'text-base'} ${isServicesActive ? 'text-primary after:content-[""] after:absolute after:-bottom-1.5 after:left-1/2 after:-translate-x-1/2 after:w-[calc(100%-16px)] after:h-[2px] after:bg-primary after:rounded-full' : ''}`}
                >
                  <span className="flex items-center">Services</span>
                </NavigationMenuTrigger>
                <NavigationMenuContent className="md:w-[560px] lg:w-[600px] xl:w-[680px] z-[100] bg-white dark:bg-transparent">
                  <div className="p-3">
                    <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-border/60">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Our Engineering &amp; Consulting Services
                      </span>
                      <NavigationMenuLink asChild>
                        <button
                          type="button"
                          onClick={() => navigateToTop('/services')}
                          className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                        >
                          View All Services &rarr;
                        </button>
                      </NavigationMenuLink>
                    </div>
                    <ul className="grid grid-cols-2 xl:grid-cols-3 gap-1">
                      {serviceMenuItems.map((item) => {
                        const Icon = item.icon;
                        const active = currentPath === item.path;
                        return (
                          <li key={item.path}>
                            <NavigationMenuLink asChild>
                              <button
                                type="button"
                                onClick={() => navigateToTop(item.path)}
                                className={`flex items-center gap-2.5 w-full text-left px-2.5 py-2 rounded-lg transition-all duration-200 font-medium text-[13px] group cursor-pointer ${
                                  active
                                    ? 'bg-primary/10 text-primary dark:text-primary'
                                    : 'text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/[0.08] hover:text-primary dark:hover:text-white'
                                }`}
                              >
                                <div
                                  className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors shrink-0 ${item.bg}`}
                                >
                                  <Icon className={`h-3.5 w-3.5 ${item.color}`} />
                                </div>
                                <span className="truncate">{item.label}</span>
                              </button>
                            </NavigationMenuLink>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <button onClick={() => navigateToTop('/products')} className={navItemClass('/products')}>Products</button>
          <button onClick={() => navigateToTop('/portfolio')} className={navItemClass('/portfolio')}>Portfolio</button>
          
          <button onClick={() => navigateToTop('/industries')} className={navItemClass('/industries')}>
            Industries
          </button>
          
          <div className="flex items-center space-x-2 ml-3">
            <ThemeToggle />
            <Button 
              onClick={() => navigateToTop('/request-quote')} 
              className={`bg-primary hover:bg-primary/80 text-white font-medium rounded-md transition-all duration-300 hover:scale-105 ${
                isScrolled ? 'px-3 py-1.5 h-8 text-xs' : 'px-4 py-2 h-9 text-sm'
              }`}
            >
              Request Quote
            </Button>
            <Button 
              onClick={() => navigateToTop('/schedule-meeting')} 
              className={`bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#5558e3] hover:to-[#7c4de7] text-white font-medium rounded-full transition-all duration-300 hover:scale-105 shadow-lg ${
                isScrolled ? 'px-3 py-1.5 h-8 text-xs' : 'px-4 py-2 h-9 text-sm'
              }`}
            >
              Schedule Meeting
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Button & Theme Toggle */}
        <div className="lg:hidden flex items-center gap-1.5">
          <ThemeToggle />
          <button 
            onClick={toggleMenu} 
            className="text-foreground p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-muted/80 transition-colors"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation - Solid non-transparent background */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0d1117] border-t border-border/50 absolute w-full top-full left-0 shadow-2xl z-50 max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="flex flex-col p-5 gap-2">
            {/* Nav Items with icons */}
            <button 
              onClick={() => navigateToTop('/')} 
              className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[15px] group"
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Home className="h-[18px] w-[18px] text-primary" />
              </div>
              Home
            </button>
            
            {/* About Section with Dropdown */}
            <div>
              <button 
                onClick={toggleAbout} 
                className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[15px] group"
              >
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <Info className="h-[18px] w-[18px] text-cyan-400" />
                </div>
                <span className="flex-1 text-left">About</span>
                <ChevronDown className={`h-5 w-5 text-slate-700 dark:text-gray-300 transition-transform duration-300 ${isAboutOpen ? 'rotate-180' : ''}`} strokeWidth={3} />
              </button>
              
              {isAboutOpen && (
                <div className="ml-[52px] mt-1.5 mb-1.5 space-y-1 border-l-2 border-primary/20 pl-3 animate-in slide-in-from-top-2">
                  <button 
                    onClick={() => navigateToTop('/about')} 
                    className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[44px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors shrink-0">
                      <Users className="h-4 w-4 text-blue-400" />
                    </div>
                    <span>About Us</span>
                  </button>
                  <button 
                    onClick={() => navigateToTop('/about/story')} 
                    className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[44px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors shrink-0">
                      <BookOpen className="h-4 w-4 text-purple-400" />
                    </div>
                    <span>Our Story</span>
                  </button>
                  <button 
                    onClick={() => navigateToTop('/about/founder')} 
                    className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[44px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors shrink-0">
                      <UserCircle className="h-4 w-4 text-amber-400" />
                    </div>
                    <span>About Founder</span>
                  </button>
                  <button 
                    onClick={() => navigateToTop('/about/team')} 
                    className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[44px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors shrink-0">
                      <Users className="h-4 w-4 text-cyan-400" />
                    </div>
                    <span>Meet The Team</span>
                  </button>
                  <button 
                    onClick={() => navigateToTop('/careers')} 
                    className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[44px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors shrink-0">
                      <Rocket className="h-4 w-4 text-emerald-400" />
                    </div>
                    <span>Careers</span>
                  </button>
                  <button 
                    onClick={() => navigateToTop('/blog')} 
                    className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[44px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-pink-500/10 flex items-center justify-center group-hover:bg-pink-500/20 transition-colors shrink-0">
                      <PenLine className="h-4 w-4 text-pink-400" />
                    </div>
                    <span>Blog & Articles</span>
                  </button>
                </div>
              )}
            </div>
            
            {/* Services Section with Dropdown */}
            <div>
              <button
                onClick={toggleServices}
                className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[15px] group"
              >
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                  <Briefcase className="h-[18px] w-[18px] text-violet-400" />
                </div>
                <span className="flex-1 text-left">Services</span>
                <ChevronDown
                  className={`h-5 w-5 text-slate-700 dark:text-gray-300 transition-transform duration-300 ${
                    isServicesOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={3}
                />
              </button>

              {isServicesOpen && (
                <div className="ml-[52px] mt-1.5 mb-1.5 space-y-1 border-l-2 border-primary/20 pl-3 animate-in slide-in-from-top-2">
                  {serviceMenuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.path}
                        onClick={() => navigateToTop(item.path)}
                        className="flex items-center gap-3 text-slate-700 dark:text-gray-300 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[42px] px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] w-full text-[14px] group text-left"
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shrink-0 ${item.bg}`}>
                          <Icon className={`h-4 w-4 ${item.color}`} />
                        </div>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
            
            <button onClick={() => navigateToTop('/products')} className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[15px] group">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Package className="h-[18px] w-[18px] text-emerald-400" />
              </div>
              Products
            </button>
            
            <button onClick={() => navigateToTop('/portfolio')} className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[15px] group">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                <FolderGit2 className="h-[18px] w-[18px] text-indigo-400" />
              </div>
              Portfolio
            </button>

            
            <button onClick={() => navigateToTop('/industries')} className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[15px] group">
              <div className="w-9 h-9 rounded-lg bg-rose-500/10 flex items-center justify-center group-hover:bg-rose-500/20 transition-colors">
                <Factory className="h-[18px] w-[18px] text-rose-400" />
              </div>
              Industries
            </button>
            
            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-3" />
            
            {/* Action Buttons - matching nav item style */}
            <div className="space-y-2">
              <button 
                onClick={() => navigateToTop('/request-quote')} 
                className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[15px] group w-full"
              >
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <FileText className="h-[18px] w-[18px] text-cyan-400" />
                </div>
                Request Quote
              </button>
              <button 
                onClick={() => navigateToTop('/schedule-meeting')} 
                className="flex items-center gap-3.5 text-slate-800 dark:text-gray-200 hover:text-primary dark:hover:text-white transition-all duration-200 font-medium min-h-[50px] px-4 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] text-[15px] group w-full"
              >
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                  <CalendarDays className="h-[18px] w-[18px] text-violet-400" />
                </div>
                Schedule Meeting
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
