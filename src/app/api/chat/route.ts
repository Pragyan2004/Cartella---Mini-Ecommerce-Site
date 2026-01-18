import { NextResponse } from 'next/server';
import { getAllProducts } from '@/lib/data';

const GROQ_API_KEY = process.env.GROQ_API_KEY;

export async function POST(req: Request) {
    if (!GROQ_API_KEY) {
        return NextResponse.json({ error: 'Groq API key not configured' }, { status: 500 });
    }

    try {
        const { messages, context } = await req.json();

        // Fetch products to give the AI real store knowledge
        // We only take essential fields to save tokens
        const products = await getAllProducts(50); // Get top 50 products
        const productCatalog = products.map(p => ({
            id: p.id,
            name: p.name,
            price: `$${p.discountPrice || p.price}`,
            category: p.category,
            stock: p.stock > 0 ? 'In Stock' : 'Out of Stock'
        })).map(p => `- ${p.name} (${p.price}) [${p.category}]`).join('\n');

        const systemMessage = {
            role: 'system',
            content: `You are CartellaBot, the intelligent shopping assistant for Cartella.
      
      Your Goal: Help customers find the perfect product from our catalog.
      
      Guidelines:
      - ONLY recommend products from the Catalog below.
      - If asked about a product not in the list, politely say we don't carry it.
      - Be concise, friendly, and professional (Cartella tone).
      - Highlight deals where possible.

      Current Product Catalog:
      ${productCatalog}
      
      User Context: ${context || 'Browsing store'}`
        };

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'mixtral-8x7b-32768',
                messages: [systemMessage, ...messages],
                temperature: 0.7,
                max_tokens: 450,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Groq API Error:', errorData);
            throw new Error(`Groq API Error: ${response.statusText}`);
        }

        const data = await response.json();
        return NextResponse.json(data);
    } catch (error: any) {
        console.error('Chat API Error:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}

