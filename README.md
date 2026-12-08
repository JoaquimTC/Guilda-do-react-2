# Guilda do React ⚔️

Oi! Esse é o meu projeto da atividade de **componentes reutilizáveis com Tailwind CSS**. Eu já tinha a "Guilda do React" da atividade passada, então resolvi continuar nela: agora a guilda tem visual de taverna, e cada componente da biblioteca ganhou um papel dentro do RPG.

- **Card** é a ficha do aventureiro
- **Badge** mostra a classe e o rank (Novato, Veterano, Lendário)
- **Input** é o cadastro de novo membro
- **Button** recruta, limpa o formulário ou manda alguém abandonar a guilda
- **Alert** é o aviso do sistema ("Fulano entrou na guilda!", "Recrutamento falhou...")

## Como rodar

```bash
npm install
npm run dev
```

Depois é só abrir o endereço que o Vite mostrar no terminal (normalmente `http://localhost:5173`).

## Instalando e configurando o Tailwind

Esse foi o passo a passo (usei a versão 3, que trabalha com o `tailwind.config.js`):

1. Instalar as dependências:
   ```bash
   npm install -D tailwindcss@3 postcss autoprefixer
   ```
2. Gerar os arquivos de configuração:
   ```bash
   npx tailwindcss init -p
   ```
3. Dizer ao Tailwind onde procurar as classes, no `tailwind.config.js`:
   ```js
   content: ['./index.html', './src/**/*.{js,jsx}'],
   ```
4. Colocar as diretivas no `src/index.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
5. Importar o CSS no `src/main.jsx`:
   ```jsx
   import './index.css'
   ```

Também instalei o `clsx`, que ajuda a juntar classes condicionais sem virar uma bagunça de template string.

No `tailwind.config.js` eu ainda criei as cores da guilda (`taverna`, `pergaminho`, `ouro`, `sangue`, `musgo`) e as duas fontes, dentro de `theme.extend`.

## Os componentes

| Componente | Como variar |
|---|---|
| `Button` | `variant`: `primary`, `secondary` ou `danger`. `size`: `sm`, `md` ou `lg` |
| `Badge` | `variant`: `default`, `info`, `gold`, `success` ou `danger` |
| `Input` | `label` para o título do campo e `error` para a mensagem de erro (a borda também muda de cor) |
| `Card` | `titulo`, `descricao` e `children` |
| `Alert` | `variant`: `success`, `error` ou `warning` |

Um exemplo de uso:

```jsx
<Button variant="danger" size="sm">Abandonar guilda</Button>
<Alert variant="warning">Fulano já faz parte da guilda.</Alert>
```

### Como as variantes funcionam

Cada componente tem um objeto com as classes completas de cada variante. O componente escolhe qual usar pela prop:

```jsx
const variants = {
  primary: 'bg-ouro-500 text-taverna-900',
  danger: 'bg-sangue-600 text-pergaminho',
}

<button className={variants[variant]}>...</button>
```

Assim dá para criar uma variante nova mexendo em um lugar só.

## Reflexão: Tailwind ou CSS tradicional no React?

Depois de montar essa biblioteca, minha opinião é que o Tailwind **combina bem com React**, mas não é perfeito.

**O que eu achei bom**

- Fica muito mais rápido estilizar. Eu escrevo a classe direto no JSX e já vejo o resultado, sem ficar pulando entre o `.jsx` e o `.css`.
- O estilo mora dentro do componente. Se eu quiser reaproveitar ou mover o `Button`, ele leva o visual junto.
- Não existe aquele risco de duas classes com o mesmo nome se sobrescrevendo em lugares diferentes do projeto.
- As escalas prontas de cor, espaçamento e tamanho ajudam o visual a ficar consistente.
- O CSS final só inclui as classes que eu realmente usei.

**O que me incomodou**

- O JSX fica comprido e cheio de classes. Em elementos mais elaborados, a leitura cansa.
- No começo tem muita classe para aprender. Ajuda ter a documentação aberta ao lado.
- Classe dinâmica tem pegadinha. Algo como `` `bg-${cor}-500` `` **não funciona direito**, porque o Tailwind lê o código como texto e só gera as classes que aparecem escritas por inteiro. Por isso usei objetos de variantes com as classes completas.
- Estilo e estrutura ficam no mesmo lugar. Quem está acostumado com HTML de um lado e CSS do outro pode estranhar.
- O projeto passa a depender da configuração e do build do Tailwind.

**Conclusão**

Em React o componente já é a unidade de reuso, e as variantes por props evitam repetir código. Por isso, para esse tipo de biblioteca de interface, achei que o Tailwind compensa. Para um projeto bem pequeno, ou para quem prefere separar tudo, o CSS tradicional continua sendo uma boa escolha.

---

Feito por Joaquim, com React, Vite e Tailwind CSS.

