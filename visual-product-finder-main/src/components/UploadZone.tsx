import { Upload, Link as LinkIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface UploadZoneProps {
  onImageSelect: (imageUrl: string) => void;
  isLoading?: boolean;
}

export const UploadZone = ({ onImageSelect, isLoading }: UploadZoneProps) => {
  const [imageUrl, setImageUrl] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file (JPEG or PNG)");
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageSelect(result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleUrlSubmit = () => {
    if (!imageUrl) return;
    
    if (!imageUrl.match(/\.(jpeg|jpg|png|webp)$/i) && !imageUrl.includes("unsplash.com")) {
      alert("Please enter a valid image URL (JPEG, PNG, or WEBP)");
      return;
    }
    
    onImageSelect(imageUrl);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="upload">Upload File</TabsTrigger>
          <TabsTrigger value="url">Image URL</TabsTrigger>
        </TabsList>
        
        <TabsContent value="upload">
          <div
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${
              dragActive 
                ? "border-primary bg-primary/5" 
                : "border-border hover:border-primary/50"
            } ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileInput}
              disabled={isLoading}
            />
            
            <Upload className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">Drop your image here</h3>
            <p className="text-muted-foreground mb-6">or click to browse</p>
            
            <Button
              onClick={() => document.getElementById("file-upload")?.click()}
              disabled={isLoading}
              className="bg-gradient-primary"
            >
              Choose File
            </Button>
            
            <p className="text-sm text-muted-foreground mt-4">
              Supports JPEG, PNG (max 10MB)
            </p>
          </div>
        </TabsContent>
        
        <TabsContent value="url">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image-url">Image URL</Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="image-url"
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
                <Button
                  onClick={handleUrlSubmit}
                  disabled={!imageUrl || isLoading}
                  className="bg-gradient-primary"
                >
                  Search
                </Button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Enter a direct link to an image (JPEG, PNG, or WEBP format)
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
