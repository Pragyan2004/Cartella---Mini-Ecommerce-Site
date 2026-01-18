'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/lib/validations/auth';
import type { LoginFormData } from '@/types/auth';
import { useAuth } from '@/contexts/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import GoogleButton from '@/components/auth/GoogleButton';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getFirebaseErrorMessage } from '@/lib/utils/firebaseErrors';

const LoginForm: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const { signIn, signInWithGoogle } = useAuth();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            rememberMe: false,
        },
    });

    const onSubmit = async (data: LoginFormData) => {
        setLoading(true);
        setError('');

        try {
            await signIn(data.email, data.password);
            router.replace('/');
        } catch (err: any) {
            console.error('Login error:', err);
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
            // Use replace to prevent going back to login page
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
                    Welcome Back
                </h2>
                <p className="mt-3 text-gray-600 dark:text-gray-400">
                    Sign in to your account to continue
                </p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-red-600 dark:text-red-400 text-sm font-medium">{error}</p>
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
                        Or continue with email
                    </span>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Input
                    label="Email Address"
                    type="email"
                    placeholder="name@example.com"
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

                <div className="flex items-center justify-between">
                    <label className="flex items-center cursor-pointer group">
                        <input
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer transition-colors"
                            {...register('rememberMe')}
                        />
                        <span className="ml-2 text-sm text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors">
                            Remember me
                        </span>
                    </label>

                    <Link
                        href="/auth/forgot-password"
                        className="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors"
                    >
                        Forgot password?
                    </Link>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={loading}
                    className="shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transform hover:-translate-y-0.5"
                >
                    Sign In
                </Button>
            </form>

            <div className="mt-10 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                    Don't have an account?{' '}
                    <Link
                        href="/auth/signup"
                        className="font-bold text-blue-600 hover:text-blue-500 dark:text-blue-400 decoration-2 hover:underline transition-all"
                    >
                        Sign up now
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default LoginForm;
