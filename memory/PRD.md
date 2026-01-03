# Maxipãodequeijo - Product Requirements Document

## Problem Statement Original
Criar um site moderno, atrativo e totalmente responsivo para a marca Maxipãodequeijo, especializada em pães de queijo artesanais. O visual deve ser aconchegante e apetitoso, usando cores quentes como amarelo, bege e marrom claro, remetendo a tradição, sabor caseiro e qualidade premium.

## User Personas
- **Cliente Final**: Pessoas que buscam pães de queijo artesanais de qualidade para consumo próprio, festas e eventos
- **Empresas**: Negócios interessados em comprar produtos em quantidade para eventos corporativos
- **Visitantes Novos**: Pessoas descobrindo a marca através do site

## Core Requirements (Static)
1. Site moderno e responsivo
2. Design aconchegante com cores quentes (amarelo, bege, marrom)
3. Seção de produtos com 8 itens diferentes
4. Integração WhatsApp em todos os botões de compra
5. Formulário de contato
6. Seção sobre a empresa
7. Depoimentos de clientes
8. Integração redes sociais
9. Design profissional e atrativo

## Tech Stack
- **Frontend**: React 19 + Vite
- **UI Components**: Shadcn/UI + Tailwind CSS
- **Icons**: Lucide React
- **Images**: Unsplash/Pexels (professional images)
- **Forms**: React Hook Form
- **Notifications**: Sonner

## What's Been Implemented (03/01/2025)

### ✅ Atualização: Imagens Reais dos Produtos Implementadas
- Todas as fotos genéricas foram substituídas pelas imagens reais fornecidas pelo cliente
- Hero section agora exibe foto real da cesta de pães de queijo
- Produtos individuais com fotos autênticas:
  - Pão de queijo tradicional: foto única do pão dourado
  - Pão de queijo em cesta: foto profissional na cesta
  - Palito de parmesão: foto real em tigela branca
  - Chipa: foto autêntica em tigela roxa

### ✅ Página Inicial Completa
- Hero section com logo customizada
- Banner principal com imagem de pães de queijo
- Frase de impacto e botões de CTA
- Design com gradientes quentes e animações suaves
- Badge "100% artesanal"

### ✅ Seção de Produtos
- 8 produtos exibidos em cards:
  - Pão de queijo tradicional 15g, 25g, 60g, 90g
  - Pão de queijo gourmet 25g, 90g
  - Palito de parmesão
  - Chipa
- Sistema de filtros (Todos, Tradicional, Gourmet, Especial)
- Imagens profissionais de alta qualidade
- Avaliação 5 estrelas em todos os produtos
- Botão "Comprar pelo WhatsApp" em cada produto
- Hover effects e animações

### ✅ Seção Sobre a Maxipãodequeijo
- Texto descritivo sobre produção artesanal
- 4 cards informativos:
  - Produção Artesanal
  - Ingredientes Selecionados
  - Sempre Fresquinho
  - Ideal para Todas Ocasiões
- Estatísticas: 100% Artesanal, +1000 Clientes Felizes
- Imagem grande de preparação artesanal

### ✅ Seção de Depoimentos
- 3 depoimentos de clientes
- Design em cards com avatars
- Sistema de avaliação por estrelas
- Citações formatadas

### ✅ Formulário de Contato
- Campos: Nome, E-mail, Telefone, Mensagem
- Validação de formulário
- Redirecionamento automático para WhatsApp com mensagem pré-formatada
- Cards informativos laterais:
  - Telefone com link WhatsApp
  - E-mail
  - Localização
  - Horário de atendimento

### ✅ Rodapé Completo
- Logo e descrição da marca
- Links de navegação rápida
- Informações de contato
- Links para redes sociais (Instagram, Facebook, WhatsApp)
- Botão de pedido destacado
- Copyright

### ✅ Recursos Especiais
- Header fixo com scroll effect
- Menu mobile responsivo
- Navegação suave entre seções
- Botão flutuante WhatsApp (animado)
- Todas as cores seguindo a paleta quente (amarelo, laranja, bege)
- Animações de entrada e hover em todos os elementos
- 100% responsivo para mobile, tablet e desktop

## WhatsApp Integration
- Número: (11) 93147-1525
- Mensagem padrão produtos: "Olá! Fiquei interessado no [NOME_PRODUTO]. Gostaria de mais informações!"
- Mensagem formulário: Formatada com nome, e-mail, telefone e mensagem do cliente

## Design System Implemented
- **Paleta de cores**:
  - Amarelo/Dourado: `from-amber-400 to-orange-500`
  - Bege: `amber-50, orange-50, yellow-50`
  - Marrom: `amber-900, amber-800`
  - Verde (WhatsApp): `green-600, green-700`
- **Tipografia**: Sistema padrão com diferentes pesos
- **Espaçamento**: Consistente com Tailwind (px, py, space)
- **Sombras**: `shadow-lg, shadow-xl, shadow-2xl`
- **Bordas**: `rounded-xl, rounded-3xl, rounded-full`
- **Transições**: `duration-300, duration-500`

## Next Tasks
- [ ] Backend Development (Se necessário para armazenar leads/mensagens)
- [ ] Analytics/Tracking de conversões
- [ ] SEO Optimization
- [ ] Deploy em produção
- [ ] Domínio personalizado

## P0/P1/P2 Features Remaining

### P0 (Crítico) - ✅ Completo
- [x] Site responsivo funcional
- [x] Todos os produtos exibidos
- [x] Integração WhatsApp
- [x] Formulário de contato

### P1 (Alta Prioridade) - Futuro
- [ ] Sistema de pedidos online
- [ ] Painel administrativo
- [ ] Sistema de envio de e-mails automático
- [ ] Integração com Google Analytics

### P2 (Média Prioridade) - Futuro
- [ ] Blog com receitas
- [ ] Programa de fidelidade
- [ ] Sistema de avaliações reais de clientes
- [ ] Galeria de fotos de eventos

## Notes
- Todo o site foi desenvolvido com dados mock
- Não há backend implementado (apenas frontend)
- Todas as imagens são de bancos profissionais (Unsplash/Pexels)
- Site 100% funcional para apresentação e geração de leads via WhatsApp
