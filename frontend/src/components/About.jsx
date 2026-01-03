import React from 'react';
import { Card, CardContent } from './ui/card';
import { Heart, Award, Clock, Users } from 'lucide-react';

export const About = () => {
  const features = [
    {
      icon: Heart,
      title: 'Produção Artesanal',
      description: 'Cada pão de queijo é feito com amor e dedicação, seguindo receitas tradicionais'
    },
    {
      icon: Award,
      title: 'Ingredientes Selecionados',
      description: 'Utilizamos apenas ingredientes de primeira qualidade para garantir o melhor sabor'
    },
    {
      icon: Clock,
      title: 'Sempre Fresquinho',
      description: 'Produção diária para você receber sempre produtos frescos e quentinhos'
    },
    {
      icon: Users,
      title: 'Ideal para Todas Ocasiões',
      description: 'Perfeito para lanches, festas, cafés da manhã e eventos especiais'
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
              Sobre a Maxipãodequeijo
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Somos uma empresa especializada em pães de queijo artesanais, 
              comprometida em entregar produtos de altíssima qualidade com 
              aquele sabor caseiro que você tanto ama.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Nossos pães de queijo são produzidos diariamente com ingredientes 
              cuidadosamente selecionados, garantindo frescor, sabor e textura 
              incomparáveis em cada mordida.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <p className="text-4xl font-bold text-amber-600">100%</p>
                <p className="text-sm text-gray-600 mt-1">Artesanal</p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <p className="text-4xl font-bold text-amber-600">+1000</p>
                <p className="text-sm text-gray-600 mt-1">Clientes Felizes</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index}
                  className="border-2 border-amber-100 hover:border-amber-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <CardContent className="p-6 space-y-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-amber-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="mt-16 relative rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src="https://images.pexels.com/photos/17637071/pexels-photo-17637071.png"
            alt="Preparação artesanal"
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/70 via-transparent to-transparent flex items-end">
            <div className="p-8 text-white">
              <h3 className="text-3xl font-bold mb-2">
                Feito com dedicação e carinho
              </h3>
              <p className="text-lg opacity-90">
                Cada etapa da produção é cuidadosamente executada para 
                garantir a qualidade que você merece
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
