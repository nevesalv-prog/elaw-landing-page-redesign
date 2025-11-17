import { Button } from "@/components/ui/button";
import { Clock, FileText, Users } from "lucide-react";

const ProblemSection = () => {
  const problems = [
    { icon: Clock, text: "Audiências" },
    { icon: Users, text: "Clientes" },
    { icon: FileText, text: "Documentos" },
  ];

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Pare de correr atrás de prazos, andamentos e documentos
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Se você toca seu escritório sozinho ou com equipe reduzida, sabe como é difícil dar conta de tudo:
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {problems.map((problem, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 bg-muted px-6 py-3 rounded-full"
              >
                <problem.icon className="h-5 w-5 text-primary" />
                <span className="text-foreground font-medium">{problem.text}</span>
              </div>
            ))}
          </div>
          
          <p className="text-xl md:text-2xl text-foreground font-semibold mb-8">
            Com o <span className="text-primary">eLaw Adv</span>, você automatiza tarefas repetitivas e ganha tempo para focar no que realmente importa:{" "}
            <span className="text-secondary">advogar</span>.
          </p>
          
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            asChild
          >
            <a href="https://web.proadv.adv.br/#/cadastro" target="_blank" rel="noopener noreferrer">
              Teste grátis por 7 dias!
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
