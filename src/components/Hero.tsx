import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-secondary to-primary px-4 py-20">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-10"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Advogar sem grandes equipes não precisa ser sinônimo de{" "}
            <span className="text-accent-foreground bg-primary-foreground/20 px-3 py-1 rounded-lg">
              sobrecarga
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-primary-foreground/90 mb-4 max-w-4xl mx-auto leading-relaxed">
            Automatize sua advocacia com um sistema completo e com Inteligência Artificial para gestão de processos!
          </p>
          
          <p className="text-xl md:text-2xl text-primary-foreground font-semibold mb-8">
            Assine o sistema <span className="font-bold">eLaw Adv</span> e transforme a forma como você lida com prazos, intimações e redação de documentos.
          </p>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10">
            Ganhe tempo e segurança automatizando o que mais toma o seu dia, com planos a partir de{" "}
            <span className="font-bold text-2xl">R$ 70</span> ao mês!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 rounded-full shadow-2xl hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 group"
              asChild
            >
              <a href="https://web.proadv.adv.br/#/cadastro" target="_blank" rel="noopener noreferrer">
                Teste grátis por 7 dias
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
