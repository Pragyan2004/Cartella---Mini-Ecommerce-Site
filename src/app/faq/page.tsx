import Navbar from '@/components/ui/Navbar';

export default function FAQPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-white">
            <Navbar />
            <main className="pt-32 pb-16 px-4 max-w-4xl mx-auto animate-fadeIn">
                <h1 className="text-4xl font-black mb-8">Frequently Asked Questions</h1>

                <div className="space-y-6">
                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-2">How can I track my order?</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Once your order ships, you will receive a tracking number via email. You can also view your order status in your account dashboard.
                        </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-2">Do you ship internationally?</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Currently, we only ship within India. We are working on expanding to international markets soon.
                        </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-2">What happens if I receive a damaged product?</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Please contact our support team within 48 hours of delivery with photos of the damaged item. We will arrange a replacement or refund immediately.
                        </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-2xl">
                        <h3 className="font-bold text-lg mb-2">Can I cancel my order?</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            You can cancel your order within 24 hours of placing it, provided it hasn't been shipped yet. Go to 'My Orders' to initiate cancellation.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
