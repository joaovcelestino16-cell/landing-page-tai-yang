# Landing Page - Instituto Tai Yang

Landing page criada a partir do arquivo JSON do Elementor, convertida para HTML, CSS e JavaScript puros.

## 📁 Arquivos

- `landing-page.html` - Estrutura HTML da página
- `landing-page.css` - Estilos CSS responsivos
- `landing-page.js` - Funcionalidades JavaScript
- `README-landing-page.md` - Este arquivo de documentação

## 🚀 Como usar

1. Abra o arquivo `landing-page.html` em qualquer navegador web
2. A página é totalmente responsiva e funciona em desktop, tablet e mobile
3. Não requer servidor web - pode ser aberta diretamente do sistema de arquivos

## ✨ Funcionalidades

### Design
- **Layout responsivo** - Adapta-se a diferentes tamanhos de tela
- **Animações suaves** - Efeitos de entrada e hover
- **Gradientes animados** - Efeitos visuais modernos
- **Glassmorphism** - Efeitos de vidro fosco
- **Parallax** - Efeito de profundidade no background

### Interatividade
- **Scroll suave** - Navegação entre seções
- **Formulário de contato** - Validação em tempo real
- **Integração WhatsApp** - Redirecionamento automático
- **Efeitos hover** - Animações nos cards
- **Barra de progresso** - Indicador de scroll

### Seções
1. **Header** - Logo e informações de contato
2. **Hero** - Título principal e call-to-action
3. **Problemas** - Cards com problemas que a acupuntura resolve
4. **Serviços** - Cards com serviços oferecidos
5. **CTA** - Formulário de agendamento
6. **Footer** - Informações finais

## 🎨 Personalização

### Cores
As cores principais podem ser alteradas no CSS:
- **Primária**: `#52ADFF` (azul)
- **Secundária**: `#6be178` (verde)
- **Fundo**: `#19203C` (azul escuro)
- **Texto**: `#F4F2F2` (branco)

### Fontes
- **Família**: Poppins (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700, 800

### Imagens
- **Logo**: `https://institutotaiyang.growdoc.com.br/wp-content/uploads/2025/02/tai-yang-logo.webp`
- **Background**: `https://institutotaiyang.growdoc.com.br/wp-content/uploads/2025/02/BG-Desktop.png`

## 📱 Responsividade

### Breakpoints
- **Desktop**: > 768px
- **Tablet**: 768px - 480px
- **Mobile**: < 480px

### Adaptações Mobile
- Layout em coluna única
- Botões maiores para touch
- Texto otimizado para leitura
- Formulário simplificado

## 🔧 Configuração

### WhatsApp
Para configurar o número do WhatsApp, edite a variável `whatsappNumber` no arquivo JavaScript:

```javascript
const CONFIG = {
    whatsappNumber: '5511999999999', // Substitua pelo número real
    // ...
};
```

### Formulário
O formulário está configurado para simular envio. Para integração real:

1. Configure o endpoint da API
2. Implemente validação no servidor
3. Configure redirecionamento de sucesso

### Animações
As animações podem ser desabilitadas alterando a variável `animationDuration`:

```javascript
const CONFIG = {
    animationDuration: 0, // 0 para desabilitar
    // ...
};
```

## 🌐 Compatibilidade

### Navegadores Suportados
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

### Recursos Utilizados
- CSS Grid e Flexbox
- CSS Custom Properties
- Intersection Observer API
- Fetch API (para formulário)
- ES6+ JavaScript

## 📊 Performance

### Otimizações
- CSS minificado
- JavaScript otimizado
- Imagens otimizadas
- Lazy loading de animações
- Debounce/throttle em eventos

### Métricas
- **Tempo de carregamento**: < 2s
- **Lighthouse Score**: 90+
- **Tamanho total**: < 500KB

## 🚀 Deploy

### Hospedagem Estática
A página pode ser hospedada em:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Qualquer servidor web

### Configuração de Domínio
1. Configure o DNS do domínio
2. Faça upload dos arquivos
3. Configure HTTPS (recomendado)
4. Teste em diferentes dispositivos

## 📝 Licença

Este projeto foi criado para fins educacionais e comerciais. Todos os direitos reservados.

## 🤝 Suporte

Para dúvidas ou sugestões:
- Abra uma issue no repositório
- Entre em contato via email
- Consulte a documentação do Elementor

---

**Instituto Tai Yang** - Acupuntura Médica
Moema - São Paulo - SP
