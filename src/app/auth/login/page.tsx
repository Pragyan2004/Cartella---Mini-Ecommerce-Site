import LoginForm from '@/components/auth/LoginForm';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Sign In | Cartella',
    description: 'Sign in to your Cartella account for a personalized luxury shopping experience.',
};

const LoginPage = () => {
    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-50 via-white to-amber-50/30 dark:from-purple-950/20 dark:via-gray-950 dark:to-black flex items-center justify-center p-6 sm:p-12 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-400/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-400/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <div className="w-full max-w-7xl z-10">
                <div className="text-center mb-12">
                    <Link href="/" className="inline-flex items-center gap-2 group transition-all">
                        <div className="bg-gradient-premium p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-purple-500/20">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 11-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl font-black tracking-tighter">
                            <span className="text-gradient-purple">Cart</span>
                            <span className="text-amber-500">ella</span>
                        </h1>
                    </Link>
                </div>
                <LoginForm />
            </div>
        </div>
    );
};

export default LoginPage;
