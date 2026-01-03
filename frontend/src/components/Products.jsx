import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart, Star } from 'lucide-react';
import { products } from '../data/mock';

export const Products = () => {
  const [filter, setFilter] = useState('todos');

  const filteredProducts = filter === 'todos' 
    ? products 
    : products.filter(p => p.category === filter);

  const handleWhatsAppClick = (productName) => {
    const message = `Olá! Fiquei interessado no ${productName}. Gostaria de mais informações!`;
    window.open(`https://wa.me/5511931471525?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="produtos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
            Nossos Produtos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Confira nossa variedade de pães de queijo artesanais, 
            feitos com carinho e ingredientes selecionados
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Button
            onClick={() => setFilter('todos')}
            variant={filter === 'todos' ? 'default' : 'outline'}
            className={filter === 'todos' 
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
              : 'border-amber-300 text-amber-700 hover:bg-amber-50'}
          >
            Todos
          </Button>
          <Button
            onClick={() => setFilter('tradicional')}
            variant={filter === 'tradicional' ? 'default' : 'outline'}
            className={filter === 'tradicional' 
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
              : 'border-amber-300 text-amber-700 hover:bg-amber-50'}
          >
            Tradicional
          </Button>
          <Button
            onClick={() => setFilter('gourmet')}
            variant={filter === 'gourmet' ? 'default' : 'outline'}
            className={filter === 'gourmet' 
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
              : 'border-amber-300 text-amber-700 hover:bg-amber-50'}
          >
            Gourmet
          </Button>
          <Button
            onClick={() => setFilter('especial')}
            variant={filter === 'especial' ? 'default' : 'outline'}
            className={filter === 'especial' 
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' 
              : 'border-amber-300 text-amber-700 hover:bg-amber-50'}
          >
            Especial
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id}
              className="group overflow-hidden border-2 border-amber-100 hover:border-amber-300 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-white/90 text-amber-700 backdrop-blur-sm">
                    {product.weight}
                  </Badge>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-amber-900 group-hover:text-amber-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                <Button 
                  onClick={() => handleWhatsAppClick(product.name)}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Comprar pelo WhatsApp
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
