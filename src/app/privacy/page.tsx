import Navbar from '@/components/ui/Navbar';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-white">
            <Navbar />
            <main className="pt-32 pb-16 px-4 max-w-4xl mx-auto animate-fadeIn">
                <h1 className="text-4xl font-black mb-8">Privacy Policy</h1>

                <div className="prose dark:prose-invert max-w-none space-y-6">
                    <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>

                    <p>
                        At Cartella, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information.
                    </p>

                    <h2 className="text-xl font-bold">Information We Collect</h2>
                    <p>
                        We collect information you provide directly to us, such as your name, email address, shipping address, and payment details when you make a purchase.
                    </p>

                    <h2 className="text-xl font-bold">How We Use Your Information</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>To process and deliver your orders.</li>
                        <li>To send you order confirmations and updates.</li>
                        <li>To improve our website and customer service.</li>
                        <li>To prevent fraud and enhance security.</li>
                    </ul>

                    <h2 className="text-xl font-bold">Data Security</h2>
                    <p>
                        We implement industry-standard security measures to protect your data. Payment information is processed securely via encrypted gateways and is never stored on our servers.
                    </p>

                    <h2 className="text-xl font-bold">Cookies</h2>
                    <p>
                        We use cookies to enhance your browsing experience and analyze site traffic. You can control cookie preferences in your browser settings.
                    </p>
                </div>
            </main>
        </div>
    );
}

