import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaText: string;
  image?: string;
  reverse?: boolean;
}

const FeatureCard = ({ icon: Icon, title, description, ctaText, image, reverse }: FeatureCardProps) => {
  return (
    <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group">
      <CardContent className={`p-0 grid md:grid-cols-2 gap-0 ${reverse ? 'md:grid-flow-dense' : ''}`}>
        <div className={`p-8 md:p-12 flex flex-col justify-center ${reverse ? 'md:col-start-2' : ''}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {title}
          </h3>
          
          <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
            {description}
          </p>
          
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full w-fit"
            asChild
          >
            <a href="https://web.proadv.adv.br/#/cadastro" target="_blank" rel="noopener noreferrer">
              {ctaText}
            </a>
          </Button>
        </div>
        
        {image && (
          <div className={`relative h-64 md:h-auto ${reverse ? 'md:col-start-1' : ''}`}>
            <img 
              src={image} 
              alt={title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
