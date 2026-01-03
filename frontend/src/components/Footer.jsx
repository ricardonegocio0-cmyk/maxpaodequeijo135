import React from 'react';
import { Instagram, Facebook, MessageCircle, Heart } from 'lucide-react';
import { Button } from './ui/button';

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-900 via-orange-900 to-amber-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-amber-900 font-bold text-xl">M</span>
              </div>
              <span className="text-2xl font-bold">Maxipãodequeijo</span>
            </div>
            <p className="text-amber-100 text-sm leading-relaxed">
              Pães de queijo artesanais com o verdadeiro sabor caseiro. 
              Qualidade e tradição em cada mordida.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Produtos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Sobre
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-amber-100 hover:text-white transition-colors"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <ul className="space-y-2 text-amber-100 text-sm">
              <li>WhatsApp: (11) 93147-1525</li>
              <li>E-mail: contato@maxipaodequeijo.com.br</li>
              <li>São Paulo, Brasil</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Redes Sociais</h3>
            <div className="flex space-x-3 mb-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://wa.me/5511931471525" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <Button 
              onClick={() => window.open('https://wa.me/5511931471525?text=Fiquei%20interessado%20no%20p%C3%A3o%20de%20queijo', '_blank')}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Faça seu pedido
            </Button>
          </div>
        </div>

        <div className="border-t border-amber-700 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-amber-100 text-sm flex items-center">
            Feito com <Heart className="w-4 h-4 mx-1 fill-red-500 text-red-500" /> para você
          </p>
          <p className="text-amber-100 text-sm">
            © {new Date().getFullYear()} Maxipãodequeijo. Todos os direitos reservados.
          </p>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => window.open('https://wa.me/5511931471525?text=Fiquei%20interessado%20no%20p%C3%A3o%20de%20queijo', '_blank')}
          size="lg"
          className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 shadow-2xl animate-bounce"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </Button>
      </div>
    </footer>
  );
};
