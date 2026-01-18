'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
    User as FirebaseUser,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    updateProfile,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User as UserType, AuthContextType } from '@/types/auth';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<UserType | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!auth) {
            console.warn('Firebase auth not initialized');
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                const userData: UserType = {
                    uid: firebaseUser.uid,
                    email: firebaseUser.email!,
                    displayName: firebaseUser.displayName || '',
                    photoURL: firebaseUser.photoURL || '',
                    emailVerified: firebaseUser.emailVerified,
                    lastLoginAt: new Date(),
                };

                // Set user immediately - don't wait for Firestore
                setUser(userData);
                setLoading(false);

                // Update last login in Firestore (non-blocking)
                if (db) {
                    setDoc(
                        doc(db, 'users', firebaseUser.uid),
                        {
                            lastLoginAt: serverTimestamp(),
                            updatedAt: serverTimestamp(),
                        },
                        { merge: true }
                    ).catch(error => {
                        console.warn('Firestore update failed (non-critical):', error);
                    });
                }
            } else {
                setUser(null);
                setLoading(false);
            }
        });

        return unsubscribe;
    }, []);

    const signUp = async (email: string, password: string, displayName: string) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Update profile with display name
            await updateProfile(userCredential.user, {
                displayName: displayName,
            });

            // Create user document in Firestore (non-blocking)
            if (db) {
                setDoc(doc(db, 'users', userCredential.user.uid), {
                    uid: userCredential.user.uid,
                    email: email,
                    displayName: displayName,
                    emailVerified: false,
                    createdAt: serverTimestamp(),
                    updatedAt: serverTimestamp(),
                    role: 'customer',
                }).catch(error => {
                    console.warn('Firestore user creation failed (non-critical):', error);
                });
            }

        } catch (error: any) {
            console.error('Sign-up error:', error);
            throw new Error(error.message);
        }
    };

    const signIn = async (email: string, password: string) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
            // Wait a bit for the auth state to propagate
            await new Promise(resolve => setTimeout(resolve, 300));
        } catch (error: any) {
            console.error('Email Sign-In Error:', error);
            throw new Error(error.message);
        }
    };

    const signInWithGoogle = async () => {
        try {
            const provider = new GoogleAuthProvider();
            provider.setCustomParameters({
                prompt: 'select_account'
            });

            const userCredential = await signInWithPopup(auth, provider);

            // Create user document if it doesn't exist (non-blocking)
            if (db) {
                setDoc(
                    doc(db, 'users', userCredential.user.uid),
                    {
                        uid: userCredential.user.uid,
                        email: userCredential.user.email,
                        displayName: userCredential.user.displayName,
                        photoURL: userCredential.user.photoURL,
                        emailVerified: userCredential.user.emailVerified,
                        lastLoginAt: serverTimestamp(),
                        updatedAt: serverTimestamp(),
                        role: 'customer',
                    },
                    { merge: true }
                ).catch(error => {
                    console.warn('Firestore user update failed (non-critical):', error);
                });
            }

            // Wait a bit for the auth state to propagate
            await new Promise(resolve => setTimeout(resolve, 300));
        } catch (error: any) {
            console.error('Google Sign-In Error:', error);
            throw new Error(error.message);
        }
    };

    const signOut = async () => {
        try {
            await firebaseSignOut(auth);
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    const resetPassword = async (email: string) => {
        try {
            await sendPasswordResetEmail(auth, email);
        } catch (error: any) {
            throw new Error(error.message);
        }
    };

    const value: AuthContextType = {
        user,
        loading,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        resetPassword,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
