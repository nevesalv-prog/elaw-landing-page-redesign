import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Em menos de 1 minuto, veja como o eLaw Adv simplifica a gestão do seu escritório
          </h2>
        </div>
        
        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl mb-8 group">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/xeyhiRKk8VY"
            title="Conheça as funcionalidades do eLaw Adv"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-center justify-center">
            <Play className="h-20 w-20 text-primary-foreground" />
          </div>
        </div>
        
        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg"
            asChild
          >
            <a href="https://web.proadv.adv.br/#/cadastro" target="_blank" rel="noopener noreferrer">
              Contrate a partir de R$ 70/mês
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
