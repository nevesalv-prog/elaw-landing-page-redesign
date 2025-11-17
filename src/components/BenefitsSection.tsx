import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Sparkles, 
  Shield, 
  Zap, 
  TrendingUp,
  CheckCircle2 
} from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Inteligência Artificial",
      description: "IA para cálculo automático de prazos e redação de documentos"
    },
    {
      icon: Shield,
      title: "Segurança Total",
      description: "Seus dados protegidos com criptografia de ponta"
    },
    {
      icon: Zap,
      title: "Economia de Tempo",
      description: "Automatize tarefas repetitivas e ganhe horas no seu dia"
    },
    {
      icon: TrendingUp,
      title: "Aumento de Produtividade",
      description: "Gerencie mais processos com a mesma equipe"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Por que escolher o <span className="text-primary">eLaw Adv</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mais de 10.000 advogados já transformaram sua rotina com nossa plataforma
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card className="bg-gradient-to-br from-primary to-secondary text-primary-foreground border-0 shadow-2xl">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Comece agora mesmo, sem compromisso!
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>7 dias de teste grátis</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Sem necessidade de cartão de crédito</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Suporte especializado incluído</span>
                  </li>
                </ul>
              </div>
              
              <div className="text-center">
                <Button 
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
                  asChild
                >
                  <a href="https://web.proadv.adv.br/#/cadastro" target="_blank" rel="noopener noreferrer">
                    Teste grátis por 7 dias
                  </a>
                </Button>
                <p className="mt-4 text-sm opacity-90">
                  Planos a partir de R$ 70/mês
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BenefitsSection;
