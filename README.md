# Portal do Bairro

Site de exposição de marcas e lojas do bairro, desenvolvido com React e Tailwind CSS.

## 🚀 Como Publicar no GitHub (Manual)

Este projeto foi convertido para uma versão "Standalone" (arquivo único), o que facilita muito a publicação.

### Passo 1: Enviar os arquivos para o GitHub

No seu terminal, execute os seguintes comandos para salvar as alterações e enviá-las para o seu repositório:

```bash
git add .
git commit -m "Versão final standalone"
git push origin main
```

### Passo 2: Ativar o GitHub Pages

1. Acesse o seu repositório no GitHub: [https://github.com/pauloh159/portal-do-bairro](https://github.com/pauloh159/portal-do-bairro)
2. Clique na aba **Settings** (Configurações).
3. No menu lateral esquerdo, clique em **Pages**.
4. Em **Build and deployment** > **Source**, escolha **Deploy from a branch**.
5. Em **Branch**, selecione `main` e a pasta `/ (root)`.
6. Clique em **Save**.

### Passo 3: Acessar o site

Aguarde alguns minutos (pode levar de 1 a 5 minutos). O GitHub irá fornecer o link do seu site (geralmente `https://pauloh159.github.io/portal-do-bairro/`).

---

## 🛠️ Desenvolvimento Local

Para editar o site, basta abrir o arquivo `index.html` em qualquer editor de código.

Como o arquivo usa bibliotecas via CDN (React, Tailwind), você pode visualizar as alterações simplesmente abrindo o arquivo `index.html` no seu navegador (clique duas vezes no arquivo ou arraste para o Chrome/Edge).

**Nota:** A pasta `src` foi mantida como backup do código original, mas o site funcional agora reside inteiramente no arquivo `index.html` na raiz do projeto.
