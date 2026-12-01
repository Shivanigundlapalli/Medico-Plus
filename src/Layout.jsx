
import React, { useState, useEffect } from 'react';
import { User } from '@/entities/User';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import NotificationBell from '@/components/NotificationBell';
import AIChatbot from '@/components/AIChatbot';
import LanguageToggle from '@/components/LanguageToggle';
import SafetyWarningToast from '@/components/SafetyWarningToast';
import { LogOut, UserCircle, Shield, Users, Home, Menu, X, Pill, Stethoscope } from 'lucide-react';
import { createPageUrl } from '@/utils';

export default function Layout({ children, currentPageName }) {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserAndRedirect = async () => {
            try {
                const currentUser = await User.me();
                setUser(currentUser);
                setIsAdmin(currentUser.role === 'admin');

                // If the app first loads on the dashboard, redirect to home.
                // This is done only once per session to allow for actual navigation to the dashboard later.
                const hasRedirected = sessionStorage.getItem('hasRedirectedFromDashboard');
                if (!hasRedirected && currentPageName === 'Dashboard') {
                    sessionStorage.setItem('hasRedirectedFromDashboard', 'true');
                    navigate(createPageUrl("Home"), { replace: true });
                    return; // Prevent further rendering on the old page
                }
            } catch (e) {
                setUser(null);
            }
        };
        fetchUserAndRedirect();
    }, [currentPageName, navigate]);

    const handleLogout = async () => {
        sessionStorage.removeItem('hasRedirectedFromDashboard'); // Clear on logout
        await User.logout();
        navigate(createPageUrl("Welcome"));
    };

    const handleLanguageChange = (newLanguage) => {
        setUser(prev => ({ ...prev, preferred_language: newLanguage }));
    };

    const noLayoutPages = ['Welcome', 'ProfileSetup'];
    if (noLayoutPages.includes(currentPageName) || !user) {
        return <>{children}</>;
    }
    
    const navLinks = (
        <>
            <Link to={createPageUrl('Home')} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-purple-600 hover:text-purple-700 hover:bg-purple-100 text-sm sm:text-base"><Home className="w-4 h-4 sm:w-5 sm:h-5 mr-2"/> Home</Button>
            </Link>
            <Link to={createPageUrl('Dashboard')} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-purple-600 hover:text-purple-700 hover:bg-purple-100 text-sm sm:text-base">Dashboard</Button>
            </Link>
            <Link to={createPageUrl('MyMedications')} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-purple-600 hover:text-purple-700 hover:bg-purple-100 text-sm sm:text-base"><Pill className="w-4 h-4 sm:w-5 sm:h-5 mr-2"/> Medication</Button>
            </Link>
            <Link to={createPageUrl('HealthGuide')} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-purple-600 hover:text-purple-700 hover:bg-purple-100 text-sm sm:text-base"><Stethoscope className="w-4 h-4 sm:w-5 sm:h-5 mr-2"/> Book Doctor</Button>
            </Link>
            <Link to={createPageUrl('CommunityFeed')} onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full justify-start text-purple-600 hover:text-purple-700 hover:bg-purple-100 text-sm sm:text-base"><Users className="w-4 h-4 sm:w-5 sm:h-5 mr-2"/> Community</Button>
            </Link>
            {isAdmin && (
                <Link to={createPageUrl('AdminPanel')} onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full justify-start border-purple-300 text-purple-600 hover:bg-purple-100 text-sm sm:text-base"><Shield className="w-3 h-3 sm:w-4 sm:h-4 mr-2"/>Admin</Button>
                </Link>
            )}
        </>
    );

    return (
        <div className="min-h-screen bg-purple-50 font-sans">
            <header className="bg-white shadow-md sticky top-0 z-40 transition-all duration-300 border-2 border-transparent hover:shadow-lg hover:border-purple-400">
                <nav className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
                    <div className="flex items-center justify-between h-14 sm:h-16">
                        <Link to={createPageUrl('Home')} className="flex items-center gap-1 sm:gap-2 text-lg sm:text-xl font-bold">
                            <span className="bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent text-xl sm:text-2xl font-bold">
                                Medico+
                            </span>
                        </Link>
                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1 xl:gap-2">
                            {navLinks}
                        </div>
                        <div className="flex items-center gap-1 sm:gap-2">
                             <div className="hidden sm:block">
                                <LanguageToggle 
                                    currentLanguage={user?.preferred_language || 'english'}
                                    onLanguageChange={handleLanguageChange}
                                />
                            </div>
                            <NotificationBell />
                            <Link to={createPageUrl('ProfileSetup')}>
                                <Button variant="ghost" size="icon" className="text-purple-600 hover:text-purple-700 hover:bg-purple-100 w-8 h-8 sm:w-10 sm:h-10"><UserCircle className="h-4 w-4 sm:h-6 sm:w-6" /></Button>
                            </Link>
                            <Button variant="outline" size="icon" onClick={handleLogout} className="border-purple-300 text-purple-600 hover:bg-purple-100 hidden md:inline-flex w-8 h-8 sm:w-10 sm:h-10">
                                <LogOut className="h-3 w-3 sm:h-5 sm:w-5" />
                            </Button>
                            {/* Mobile Menu Button */}
                            <div className="md:hidden">
                                <Button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} variant="ghost" size="icon" className="w-8 h-8 sm:w-10 sm:h-10">
                                    {isMobileMenuOpen ? <X className="h-4 w-4 sm:h-6 sm:w-6" /> : <Menu className="h-4 w-4 sm:h-6 sm:w-6" />}
                                </Button>
                            </div>
                        </div>
                    </div>
                </nav>
                 {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-200">
                        <div className="p-3 sm:p-4 space-y-2">
                           <div className="sm:hidden mb-3">
                                <LanguageToggle 
                                    currentLanguage={user?.preferred_language || 'english'}
                                    onLanguageChange={handleLanguageChange}
                                />
                            </div>
                           {navLinks}
                           <Button variant="outline" onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="w-full border-purple-300 text-purple-600 text-sm sm:text-base">
                                <LogOut className="h-4 w-4 sm:h-5 sm:h-5 mr-2" /> Logout
                            </Button>
                        </div>
                    </div>
                )}
            </header>
            <main>
                {children}
            </main>
            <AIChatbot />
            <SafetyWarningToast />
        </div>
    );
}
