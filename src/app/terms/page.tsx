import Navbar from '@/components/ui/Navbar';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-white">
            <Navbar />
            <main className="pt-32 pb-16 px-4 max-w-4xl mx-auto animate-fadeIn">
                <h1 className="text-4xl font-black mb-8">Terms & Conditions</h1>

                <div className="prose dark:prose-invert max-w-none space-y-6">
                    <p className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2 className="text-xl font-bold">1. Introduction</h2>
                    <p>
                        Welcome to Cartella. By accessing our website and using our services, you agree to bound by these Terms and Conditions. Please read them carefully.
                    </p>

                    <h2 className="text-xl font-bold">2. Products and Pricing</h2>
                    <p>
                        We strive to display products and prices accurately. However, pricing errors may occur. We reserve the right to cancel orders involving pricing errors. All prices are in Indian Rupees (INR) and include GST unless stated otherwise.
                    </p>

                    <h2 className="text-xl font-bold">3. Shipping and Delivery</h2>
                    <p>
                        Delivery times are estimates. We are not responsible for delays caused by third-party courier services. Free shipping applies to orders above â‚¹8000.
                    </p>

                    <h2 className="text-xl font-bold">4. Returns and Refunds</h2>
                    <p>
                        You may return eligible items within 30 days of delivery. Refunds are processed to the original payment method within 5-7 business days after we receive the return.
                    </p>

                    <h2 className="text-xl font-bold">5. User Account</h2>
                    <p>
                        You are responsible for maintaining the confidentiality of your account credentials. You agree to accept responsibility for all activities that occur under your account.
                    </p>
                </div>
            </main>
        </div>
    );
}

