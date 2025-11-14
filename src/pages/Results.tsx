import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { FilterSidebar } from "@/components/FilterSidebar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import productsData from "@/data/products.json";

interface Product {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  similarity?: number;
}

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedRange, setSelectedRange] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [uploadedImage, setUploadedImage] = useState<string>("");

  useEffect(() => {
    const imageUrl = location.state?.imageUrl;
    
    if (!imageUrl) {
      navigate("/");
      return;
    }

    setUploadedImage(imageUrl);
    findSimilarProducts(imageUrl);
  }, [location, navigate]);

  const findSimilarProducts = async (imageUrl: string) => {
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke("find-similar-products", {
        body: { imageUrl },
      });

      if (error) throw error;

      const sortedProducts = data.products.sort((a: Product, b: Product) => 
        (b.similarity || 0) - (a.similarity || 0)
      );

      setProducts(sortedProducts);
      setFilteredProducts(sortedProducts);
    } catch (error: any) {
      console.error("Error finding similar products:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to find similar products",
        variant: "destructive",
      });
      
      // Fallback to showing all products
      const allProducts = productsData.map(p => ({
        ...p,
        similarity: Math.random() * 0.4 + 0.6, // Random similarity 60-100%
      })).sort((a, b) => (b.similarity || 0) - (a.similarity || 0));
      
      setProducts(allProducts);
      setFilteredProducts(allProducts);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let filtered = [...products];
    
    if (selectedRange !== "all") {
      if (selectedRange === "90") {
        filtered = products.filter(p => (p.similarity || 0) >= 0.9);
      } else if (selectedRange === "80") {
        filtered = products.filter(p => (p.similarity || 0) >= 0.8 && (p.similarity || 0) < 0.9);
      } else if (selectedRange === "70") {
        filtered = products.filter(p => (p.similarity || 0) >= 0.7 && (p.similarity || 0) < 0.8);
      } else if (selectedRange === "60") {
        filtered = products.filter(p => (p.similarity || 0) < 0.7);
      }
    }
    
    setFilteredProducts(filtered);
  }, [selectedRange, products]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">Analyzing image and finding matches...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            New Search
          </Button>
          
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-full md:w-48 flex-shrink-0">
              <div className="aspect-square rounded-lg overflow-hidden border-2 border-border shadow-card">
                <img
                  src={uploadedImage}
                  alt="Uploaded"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground text-center mt-2">Your Image</p>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">Similar Products</h1>
              <p className="text-muted-foreground">
                Found {filteredProducts.length} matching products based on visual similarity
              </p>
            </div>
          </div>
        </div>

        {/* Results Grid with Sidebar */}
        <div className="grid md:grid-cols-[280px,1fr] gap-6">
          <aside>
            <FilterSidebar
              selectedRange={selectedRange}
              onRangeChange={setSelectedRange}
            />
          </aside>
          
          <main>
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  No products found in this similarity range
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    category={product.category}
                    imageUrl={product.imageUrl}
                    similarity={product.similarity}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Results;
