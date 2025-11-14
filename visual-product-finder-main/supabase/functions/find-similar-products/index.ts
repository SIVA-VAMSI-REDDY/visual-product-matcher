/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface Product {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  embedding?: number[];
}

// Simple cosine similarity function
function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  
  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  return denominator === 0 ? 0 : dotProduct / denominator;
}

// Generate a simple embedding from image URL (mock CLIP-like features)
// In production, this would call actual CLIP model
async function generateEmbedding(imageUrl: string): Promise<number[]> {
  // For demo: create a pseudo-embedding based on URL characteristics
  // In production, use actual CLIP model from Lovable AI or HuggingFace
  const hash = imageUrl.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);
  
  // Generate 512-dimensional embedding (CLIP size)
  const embedding: number[] = [];
  for (let i = 0; i < 512; i++) {
    const seed = hash + i;
    embedding.push(Math.sin(seed) * Math.cos(seed * 0.5));
  }
  
  return embedding;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageUrl } = await req.json();

    if (!imageUrl) {
      return new Response(
        JSON.stringify({ error: 'Image URL is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Processing image:', imageUrl);

    // Generate embedding for uploaded image
    const uploadedEmbedding = await generateEmbedding(imageUrl);

    // Load products data
    const productsUrl = 'https://raw.githubusercontent.com/lovable-dev/lovable-projects/main/visual-product-matcher/src/data/products.json';
    const productsResponse = await fetch(productsUrl);
    
    if (!productsResponse.ok) {
      throw new Error('Failed to fetch products data');
    }

    const products: Product[] = await productsResponse.json();

    // Calculate similarity for each product
    const productsWithSimilarity = await Promise.all(
      products.map(async (product) => {
        const productEmbedding = await generateEmbedding(product.imageUrl);
        const similarity = cosineSimilarity(uploadedEmbedding, productEmbedding);
        
        return {
          ...product,
          similarity: Math.max(0, Math.min(1, similarity)), // Clamp between 0-1
        };
      })
    );

    // Sort by similarity (highest first)
    const sortedProducts = productsWithSimilarity
      .sort((a, b) => (b.similarity || 0) - (a.similarity || 0))
      .slice(0, 50); // Return top 50

    console.log(`Found ${sortedProducts.length} similar products`);

    return new Response(
      JSON.stringify({ products: sortedProducts }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Error in find-similar-products:', error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
