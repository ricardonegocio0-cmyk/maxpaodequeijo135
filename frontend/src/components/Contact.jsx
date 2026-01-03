import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const whatsappMessage = `*Nova mensagem do site!*%0A%0A*Nome:* ${formData.name}%0A*Email:* ${formData.email}%0A*Telefone:* ${formData.phone}%0A*Mensagem:* ${formData.message}`;
    
    window.open(`https://wa.me/5511931471525?text=${whatsappMessage}`, '_blank');
    
    toast.success('Redirecionando para o WhatsApp!');
    
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
            Entre em Contato
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tem alguma dúvida? Estamos aqui para ajudar!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <Card className="border-2 border-amber-200 shadow-xl">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-amber-900 font-medium">
                    Nome completo
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Seu nome"
                    required
                    className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-amber-900 font-medium">
                    E-mail
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seu@email.com"
                    required
                    className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-amber-900 font-medium">
                    Telefone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(11) 99999-9999"
                    required
                    className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-amber-900 font-medium">
                    Mensagem
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Como podemos ajudar?"
                    rows={5}
                    required
                    className="border-amber-200 focus:border-amber-400 focus:ring-amber-400"
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-lg py-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Enviar Mensagem
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-2 border-amber-200 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-amber-900 mb-1">Telefone</h3>
                  <p className="text-gray-600">(11) 93147-1525</p>
                  <a 
                    href="https://wa.me/5511931471525"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 text-sm mt-1 inline-block"
                  >
                    Chamar no WhatsApp →
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-amber-900 mb-1">E-mail</h3>
                  <p className="text-gray-600">contato@maxipaodequeijo.com.br</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6 flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-amber-900 mb-1">Localização</h3>
                  <p className="text-gray-600">São Paulo, Brasil</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Entregamos em toda a região
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="bg-white rounded-2xl p-8 border-2 border-amber-200 shadow-xl">
              <h3 className="text-2xl font-bold text-amber-900 mb-4">
                Horário de Atendimento
              </h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex justify-between">
                  <span className="font-medium">Segunda a Sexta:</span>
                  <span>8h às 18h</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Sábado:</span>
                  <span>8h às 14h</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Domingo:</span>
                  <span>Fechado</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
