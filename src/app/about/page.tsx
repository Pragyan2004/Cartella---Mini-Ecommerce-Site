import Navbar from '@/components/ui/Navbar';

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 font-sans text-gray-900 dark:text-white">
            <Navbar />
            <main className="pt-32 pb-16 px-4 max-w-4xl mx-auto animate-fadeIn">
                <h1 className="text-4xl font-black mb-8 text-transparent bg-clip-text bg-gradient-premium">About Cartella</h1>

                <div className="prose dark:prose-invert max-w-none space-y-6">
                    <p className="text-xl text-gray-600 dark:text-gray-300">
                        Welcome to Cartella, your premier destination for curated luxury goods and premium lifestyle products.
                    </p>

                    <h2 className="text-2xl font-bold mt-8">Our Mission</h2>
                    <p>
                        We believe that shopping should be an experience, not just a transaction. Our mission is to bring the world's finest products directly to your doorstep, ensuring quality, authenticity, and exceptional service every step of the way.
                    </p>

                    <h2 className="text-2xl font-bold mt-8">Our Story</h2>
                    <p>
                        Founded in 2024, Cartella emerged from a simple idea: that premium quality shouldn't be inaccessible. We started as a small team of curators passionate about design and functionality. Today, we offer a carefully selected range of electronics, fashion, home decor, and beauty products relative to the Indian market.
                    </p>

                    <h2 className="text-2xl font-bold mt-8">Why Choose Us?</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Curated Selection:</strong> Every product is handpicked for quality.</li>
                        <li><strong>Authenticity Guaranteed:</strong> We source directly from trusted manufacturers.</li>
                        <li><strong>Seamless Experience:</strong> From browsing to unboxing, we prioritize your satisfaction.</li>
                        <li><strong>Secure Payments:</strong> Encrypted transactions for peace of mind.</li>
                    </ul>
                </div>
            </main>
        </div>
    );
}

