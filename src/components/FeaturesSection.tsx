import FeatureCard from "./FeatureCard";
import { 
  Globe, 
  Calendar, 
  FolderKanban, 
  MessageSquare, 
  DollarSign 
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Globe,
      title: "Chega de perder tempo com sites de tribunais",
      description: "Capture automaticamente os andamentos, publicações e intimações em segundos.",
      ctaText: "Contrate e economize seu tempo!",
      image: "https://d335luupugsy2.cloudfront.net/cms/files/574175/1763405336/$w8qq829898t"
    },
    {
      icon: Calendar,
      title: "Não perca mais nenhum prazo processual",
      description: "Organize prazos automaticamente com IA para cálculo de prazos com base na captura de intimações e publicações",
      ctaText: "Teste grátis por 7 dias!",
      image: "https://d335luupugsy2.cloudfront.net/cms/files/574175/1760531304/$bidmsz1741p",
      reverse: true
    },
    {
      icon: FolderKanban,
      title: "Tenha mais controle e facilite sua gestão de processos",
      description: "Gerencie seus processos do começo ao fim com uma visão clara das suas tarefas",
      ctaText: "Contrate e agilize sua rotina!",
      image: "https://d335luupugsy2.cloudfront.net/cms/files/574175/1763405336/$c4rd06xfe6v"
    },
    {
      icon: MessageSquare,
      title: "Melhore o relacionamento com clientes",
      description: "Envie automaticamente os andamentos processuais aos seus clientes e os mantenha sempre informados sem esforço",
      ctaText: "Faça um teste grátis!",
      image: "https://d335luupugsy2.cloudfront.net/cms/files/574175/1763405336/$xj77lh5titd",
      reverse: true
    },
    {
      icon: DollarSign,
      title: "Mantenha suas finanças em ordem, sem planilhas",
      description: "Tenha o controle completo das finanças do seu escritório e emita boletos direto no sistema",
      ctaText: "Teste grátis por 7 dias!",
      image: "https://d335luupugsy2.cloudfront.net/cms/files/574175/1760531304/$9duyvdpeuf"
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
          Conheça as funcionalidades:
        </h2>
        
        <div className="space-y-8 mt-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
