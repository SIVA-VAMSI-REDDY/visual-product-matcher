import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  name: string;
  category: string;
  imageUrl: string;
  similarity?: number;
}

export const ProductCard = ({ name, category, imageUrl, similarity }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden group cursor-pointer transition-all hover:shadow-hover">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform group-hover:scale-110"
          loading="lazy"
        />
        {similarity !== undefined && (
          <div className="absolute top-3 right-3">
            <Badge 
              variant="secondary" 
              className="bg-background/90 backdrop-blur-sm font-semibold"
            >
              {Math.round(similarity * 100)}% match
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">{name}</h3>
        <p className="text-sm text-muted-foreground">{category}</p>
      </div>
    </Card>
  );
};
