# Instruções para Uso no Webflow - Versão 2.0

Este formulário foi desenvolvido usando a biblioteca profissional **intl-tel-input** para validação de telefone com todos os países do mundo.

## 🎯 Por que usar intl-tel-input?

- ✅ **244 países** com bandeiras e códigos
- ✅ **Validação automática** de números por país
- ✅ **Máscaras dinâmicas** que se adaptam ao país
- ✅ **Biblioteca mantida** por Google e comunidade
- ✅ **Detecção automática** de país por IP
- ✅ **Busca de países** no dropdown

## 📋 Arquivos Incluídos

1. **formulario-v2.html** - Estrutura HTML do formulário
2. **formulario-v2-styles.css** - Estilos CSS personalizados
3. **formulario-v2-validation.js** - JavaScript modular com intl-tel-input

## 🚀 Como Integrar no Webflow

### Método Recomendado: Custom Code

#### Passo 1: Adicionar Bibliotecas Externas

No **Project Settings** > **Custom Code** > **Head Code**, adicione:

```html
<!-- intl-tel-input CSS -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.4/build/css/intlTelInput.css">
```

#### Passo 2: Adicionar CSS Personalizado

Ainda no **Head Code**, após o link acima, adicione:

```html
<style>
/* Cole aqui todo o conteúdo do arquivo formulario-v2-styles.css */
</style>
```

#### Passo 3: Adicionar HTML do Formulário

1. No Webflow Designer, adicione um **Embed Element** onde deseja o formulário
2. Cole o conteúdo do formulário (apenas a parte dentro do `<body>`):

```html
<div class="page-container">
    <div class="form-wrapper">
        <div class="form-header">
            <h1>Formulário de Inscrição</h1>
            <p>Preencha todos os campos para continuar</p>
        </div>

        <form id="inscricaoForm" class="inscricao-form">
            <!-- Todo o conteúdo do formulário aqui -->
        </form>

        <div class="success-message" id="successMessage">
            <!-- Mensagem de sucesso -->
        </div>
    </div>
</div>
```

#### Passo 4: Adicionar JavaScript

No **Footer Code** (antes do `</body>`), adicione:

```html
<!-- intl-tel-input JS -->
<script src="https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.4/build/js/intlTelInput.min.js"></script>

<script>
/* Cole aqui todo o conteúdo do arquivo formulario-v2-validation.js */
</script>
```

## 🎨 Recursos do Formulário

### ✅ Validações Implementadas

1. **Nome Completo**
   - Obrigatório
   - Mínimo 2 palavras (nome e sobrenome)
   - Apenas letras e acentos
   - Cada palavra com no mínimo 2 caracteres

2. **Email**
   - Obrigatório
   - Formato válido de email
   - Validação de comprimento

3. **Telefone com intl-tel-input**
   - Obrigatório
   - **244 países disponíveis**
   - Validação automática por país
   - Máscara dinâmica ao digitar
   - Busca de países no dropdown
   - Brasil como país padrão
   - Bandeiras de todos os países

4. **Tipo de Usuário**
   - Obrigatório
   - Opções: Médico ou Não Médico

### 🌍 Recursos do Seletor de Telefone

- **Todos os países do mundo** (244 países)
- **Bandeiras em alta resolução** via flagcdn.com
- **Busca inteligente** de países
- **Validação específica** por país
- **Formatação automática** ao digitar
- **Detecção de país** (pode ser ativada)
- **Países preferidos** no topo (Brasil, EUA, Portugal, Espanha, Argentina, México)

### 🎯 Comportamentos

- **Validação em tempo real**: Campos validados ao perder o foco (blur)
- **Feedback visual**: Bordas vermelhas para campos com erro
- **Mensagens específicas**: Cada erro tem sua mensagem
- **Bloqueio de envio**: Formulário não envia se houver erros
- **Mensagem sobre botão**: "Preencha os campos corretamente"
- **Tela de sucesso**: Animação após envio bem-sucedido
- **Reset de formulário**: Botão para nova inscrição

## 🔧 Personalização

### Alterar País Padrão

No arquivo JavaScript, localize:

```javascript
this.iti = window.intlTelInput(this.fields.telefone, {
    initialCountry: 'br', // Altere aqui (use código ISO de 2 letras)
    preferredCountries: ['br', 'us', 'pt', 'es', 'ar', 'mx'],
    // ...
});
```

Códigos de país comuns:
- `br` - Brasil
- `us` - Estados Unidos
- `pt` - Portugal
- `es` - Espanha
- `ar` - Argentina
- `mx` - México
- `uk` - Reino Unido
- `fr` - França
- `de` - Alemanha
- `it` - Itália

### Alterar Países Preferidos

Modifique o array `preferredCountries`:

```javascript
preferredCountries: ['br', 'us', 'pt'], // Seus países preferidos
```

### Ativar Detecção Automática de País

Adicione a opção `geoIpLookup`:

```javascript
this.iti = window.intlTelInput(this.fields.telefone, {
    initialCountry: 'auto',
    geoIpLookup: function(callback) {
        fetch('https://ipapi.co/json')
            .then(res => res.json())
            .then(data => callback(data.country_code))
            .catch(() => callback('br'));
    },
    // ... outras opções
});
```

### Customizar Cores

No CSS, altere as variáveis:

```css
/* Dourado principal */
#D4AF37

/* Dourado escuro (gradiente) */
#B8860B

/* Vermelho de erro */
#ff4444

/* Fundo escuro */
#1a1a1a

/* Fundo do card */
rgba(0, 0, 0, 0.4)
```

### Integrar com Backend/API

No método `submitForm()` do JavaScript:

```javascript
submitForm(formData) {
    console.log('📋 Dados do Formulário:', formData);
    
    // Enviar para API
    fetch('https://sua-api.com/inscricoes', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('✅ Sucesso:', data);
        this.showSuccess();
    })
    .catch(error => {
        console.error('❌ Erro:', error);
        alert('Erro ao enviar formulário. Tente novamente.');
    });
}
```

### Integrar com Webflow Forms

Para usar o sistema nativo de formulários do Webflow:

```javascript
submitForm(formData) {
    // Cria um FormData para enviar ao Webflow
    const form = this.form;
    const webflowData = new FormData(form);
    
    // Adiciona o telefone formatado
    webflowData.set('telefone', formData.telefoneFormatado);
    
    // Envia para o Webflow
    fetch(form.action, {
        method: 'POST',
        body: webflowData
    })
    .then(response => {
        if (response.ok) {
            this.showSuccess();
        }
    });
}
```

## 🔄 Reutilização em Outras Páginas

O código é totalmente modular. Para usar em outra página:

1. **Mesma estrutura**: Use os mesmos IDs de campos
2. **Mesmo CSS**: Inclua o CSS personalizado
3. **Mesmo JS**: Inclua o JavaScript de validação
4. **Inicialização automática**: O formulário é detectado automaticamente

### Múltiplos Formulários na Mesma Página

Para ter mais de um formulário:

```html
<!-- Formulário 1 -->
<form id="inscricaoForm" class="inscricao-form">
    <!-- campos -->
</form>

<!-- Formulário 2 -->
<form id="inscricaoForm2" class="inscricao-form">
    <!-- campos com IDs diferentes -->
</form>
```

No JavaScript:

```javascript
// Inicializa ambos
const formValidator1 = new FormValidator('inscricaoForm');
const formValidator2 = new FormValidator('inscricaoForm2');
```

## 📱 Responsividade

O formulário é totalmente responsivo:

- **Desktop**: Layout completo com todos os recursos
- **Tablet**: Ajustes de espaçamento e tamanhos
- **Mobile**: Layout otimizado, campos empilhados

Breakpoints:
- `768px` - Tablet
- `480px` - Mobile

## 🐛 Troubleshooting

### Bandeiras não aparecem
- Verifique conexão com `flagcdn.com`
- Ou use bandeiras locais (veja documentação do intl-tel-input)

### Validação não funciona
- Certifique-se de que o `utils.js` está carregando
- Verifique o console do navegador para erros
- Confirme que os IDs dos campos estão corretos

### Dropdown não abre
- Verifique se o CSS do intl-tel-input está carregado
- Confirme que não há conflitos de z-index com outros elementos

### Formulário não envia
- Abra o console e veja os dados sendo coletados
- Verifique se todos os campos estão válidos
- Confirme que o botão não está desabilitado

## 📊 Dados Coletados

O formulário coleta e formata os seguintes dados:

```javascript
{
    nomeCompleto: "João Silva",
    email: "joao@email.com",
    telefone: "+5511999999999",           // Formato E.164
    telefoneFormatado: "+55 11 99999-9999", // Formato internacional
    codigoPais: "55",                      // Código do país
    pais: "Brazil",                        // Nome do país
    tipoUsuario: "medico"                  // Valor selecionado
}
```

## 🎓 Documentação Adicional

- **intl-tel-input**: https://github.com/jackocnr/intl-tel-input
- **Webflow Custom Code**: https://university.webflow.com/lesson/custom-code-in-the-head-and-body-tags

## 🔒 Segurança

- Validação no frontend é apenas UX
- **Sempre valide no backend** também
- Sanitize todos os dados antes de salvar
- Use HTTPS para transmissão de dados
- Implemente rate limiting no servidor

## 🚀 Performance

- **Bibliotecas via CDN**: Carregamento rápido e cache
- **CSS otimizado**: Seletores eficientes
- **JavaScript modular**: Código organizado e reutilizável
- **Lazy loading**: Bandeiras carregadas sob demanda

## 📞 Suporte

Este código usa bibliotecas open-source mantidas pela comunidade:
- **intl-tel-input**: Mais de 7.000 stars no GitHub
- **Atualizado regularmente** com novos países e validações
- **Documentação completa** disponível online

