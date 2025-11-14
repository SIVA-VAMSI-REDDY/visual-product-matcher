import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadZone } from "@/components/UploadZone";
import { Sparkles, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleImageSelect = async (imageUrl: string) => {
    setIsLoading(true);
    
    try {
      // Navigate to results page with the image
      navigate("/results", { state: { imageUrl } });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Visual Search</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Visual Product Matcher
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find similar products instantly using advanced AI image recognition. 
            Upload any product image and discover visually matching items.
          </p>
        </header>

        {/* Main Upload Section */}
        <section className="mb-16">
          <UploadZone onImageSelect={handleImageSelect} isLoading={isLoading} />
        </section>

        {/* Features */}
        <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-card rounded-xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Smart Matching</h3>
            <p className="text-muted-foreground">
              CLIP-powered AI analyzes visual features to find the most similar products
            </p>
          </div>
          
          <div className="bg-card rounded-xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Instant Results</h3>
            <p className="text-muted-foreground">
              Get similarity scores and matched products in seconds
            </p>
          </div>
          
          <div className="bg-card rounded-xl p-6 shadow-card border border-border">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <h3 className="font-semibold text-lg mb-2">Advanced Filters</h3>
            <p className="text-muted-foreground">
              Filter results by similarity score ranges for precise matching
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
