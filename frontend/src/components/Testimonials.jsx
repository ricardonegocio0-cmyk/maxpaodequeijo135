import React from 'react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/mock';

export const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A satisfação dos nossos clientes é nossa maior recompensa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="border-2 border-amber-100 hover:border-amber-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <CardContent className="p-6 space-y-4">
                <Quote className="w-10 h-10 text-amber-400 opacity-50" />
                
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.comment}"
                </p>

                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-amber-100">
                  <Avatar className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500">
                    <AvatarFallback className="text-white font-bold">
                      {testimonial.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-amber-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">Cliente verificado</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
