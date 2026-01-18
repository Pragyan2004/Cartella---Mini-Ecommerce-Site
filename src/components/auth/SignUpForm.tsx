'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signUpSchema } from '@/lib/validations/auth';
import type { SignUpFormData } from '@/types/auth';
import { useAuth } from '@/contexts/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import GoogleButton from '@/components/auth/GoogleButton';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getFirebaseErrorMessage } from '@/lib/utils/firebaseErrors';

const SignUpForm: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<string>('');
    const { signUp, signInWithGoogle } = useAuth();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<SignUpFormData>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            acceptTerms: false,
        },
    });

    const password = watch('password');

    const onSubmit = async (data: SignUpFormData) => {
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await signUp(data.email, data.password, data.displayName);
            setSuccess('Account created successfully! Redirecting to home...');
            setTimeout(() => router.replace('/'), 1500);
        } catch (err: any) {
            console.error('Sign-up error:', err);
            setError(getFirebaseErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setGoogleLoading(true);
        setError('');

        try {
            await signInWithGoogle();
            router.replace('/');
        } catch (err: any) {
            console.error('Google sign-in error:', err);
            setError(getFirebaseErrorMessage(err));
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <div className="max-w-md w-full mx-auto p-8 bg-white dark:bg-gray-900 rounded-2xl shadow-xl">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    Create Account
                </h2>
                <p className="mt-3 text-gray-600 dark:text-gray-400">
                    Join our premium platform today
                </p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-red-600 dark:text-red-400 text-sm font-medium">{error}</p>
                </div>
            )}

            {success && (
                <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-green-600 dark:text-green-400 text-sm font-medium">{success}</p>
                </div>
            )}

            <GoogleButton
                onClick={handleGoogleSignIn}
                loading={googleLoading}
            />

            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white dark:bg-gray-900 text-gray-500 font-medium">
                        Or sign up with email
                    </span>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    error={errors.displayName?.message}
                    icon={
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    }
                    {...register('displayName')}
                />

                <Input
                    label="Email Address"
                    type="email"
                    placeholder="you@example.com"
                    error={errors.email?.message}
                    icon={
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    }
                    {...register('email')}
                />

                <Input
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.password?.message}
                    icon={
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    }
                    {...register('password')}
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.confirmPassword?.message}
                    icon={
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    }
                    {...register('confirmPassword')}
                />

                {password && password.length >= 2 && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700">
                        <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                            Password Strength
                        </p>
                        <div className="flex gap-1.5 mb-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${password.length >= i * 3
                                        ? 'bg-gradient-to-red from-green-400 to-green-500'
                                        : 'bg-gray-200 dark:bg-gray-700'
                                        }`}
                                />
                            ))}
                        </div>
                        <ul className="grid grid-cols-2 gap-2 mt-2">
                            <li className={`flex items-center gap-2 text-xs font-medium transition-colors ${password.length >= 6 ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                                <div className={`w-1 h-1 rounded-full ${password.length >= 6 ? 'bg-green-600' : 'bg-gray-400'}`} />
                                6+ chars
                            </li>
                            <li className={`flex items-center gap-2 text-xs font-medium transition-colors ${/[A-Z]/.test(password) ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                                <div className={`w-1 h-1 rounded-full ${/[A-Z]/.test(password) ? 'bg-green-600' : 'bg-gray-400'}`} />
                                Uppercase
                            </li>
                            <li className={`flex items-center gap-2 text-xs font-medium transition-colors ${/[0-9]/.test(password) ? 'text-green-600 dark:text-green-400' : 'text-gray-400'}`}>
                                <div className={`w-1 h-1 rounded-full ${/[0-9]/.test(password) ? 'bg-green-600' : 'bg-gray-400'}`} />
                                Number
                            </li>
                        </ul>
                    </div>
                )}

                <div className="space-y-4">
                    <label className="flex items-start cursor-pointer group">
                        <input
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1 cursor-pointer"
                            {...register('acceptTerms')}
                        />
                        <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors">
                            I agree to the{' '}
                            <Link href="/terms" className="text-blue-600 font-bold hover:text-blue-500 transition-colors underline decoration-blue-500/30">
                                Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link href="/privacy" className="text-blue-600 font-bold hover:text-blue-500 transition-colors underline decoration-blue-500/30">
                                Privacy Policy
                            </Link>
                        </span>
                    </label>
                    {errors.acceptTerms && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-medium animate-pulse">{errors.acceptTerms.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={loading}
                    className="shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transform hover:-translate-y-0.5"
                >
                    Create Account
                </Button>
            </form>

            <div className="mt-10 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                    Already have an account?{' '}
                    <Link
                        href="/auth/login"
                        className="font-bold text-blue-600 hover:text-blue-500 dark:text-blue-400 decoration-2 hover:underline transition-all"
                    >
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SignUpForm;
