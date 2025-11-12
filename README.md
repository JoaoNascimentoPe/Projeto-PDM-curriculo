# MeuCurrículo - Portfólio Móvel 📱

Projeto desenvolvido para a cadeira de **Programação para Dispositivos Móveis 2025.2**.

Este é um aplicativo de portfólio móvel desenvolvido por João Nascimento. O objetivo é apresentar informações profissionais, projetos e habilidades em um formato de currículo interativo para dispositivos móveis, construído com React Native e Expo.

---

## 📌 Funcionalidades Principais

O aplicativo é estruturado com navegação por abas, contendo as seguintes seções:

* **🏠 Início:** Tela inicial de boas-vindas com foto e uma breve introdução.
* **🧑‍💻 Sobre:** Apresenta uma descrição do perfil profissional do desenvolvedor e detalhes técnicos sobre a construção deste aplicativo.
* **🎓 Formação:** Lista a formação acadêmica e técnica do desenvolvedor, incluindo cursos técnicos e de nível superior.
* **🧠 Habilidades:** Detalha as capacidades em Front-end, Back-end, Infraestrutura e Banco de Dados.
* **📁 Projetos:** Exibe uma lista de projetos em destaque desenvolvidos, com links para os repositórios no GitHub.
* **✉️ Contato:** Um formulário que permite ao usuário enviar uma mensagem direta via WhatsApp, utilizando a API de link do aplicativo.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído utilizando tecnologias modernas para o desenvolvimento móvel:

* **React:** Versão 19.1.0
* **React Native:** Versão 0.81.5
* **Expo:** SDK ~54.0.23
* **Expo Router:** Versão ~6.0.14, para navegação baseada em arquivos.
* **TypeScript**
* **Lucide Icons:** Para a iconografia do aplicativo.

---

## 🚀 Como Executar o Projeto

**Pré-requisitos:**
* Node.js (LTS recomendado)
* NPM ou Yarn
* Expo Go (para dispositivo móvel) ou Emulador Android / Simulador iOS

**Passos:**

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/joaonascimentope/projeto-pdm-curriculo.git](https://github.com/joaonascimentope/projeto-pdm-curriculo.git)
    cd projeto-pdm-curriculo
    ```

2.  **Instale as dependências:**
    (O projeto contém um `package-lock.json`, então `npm install` é o recomendado)
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento Expo:**
    ```bash
    npx expo start
    ```
    *Isso iniciará o Metro Bundler e exibirá um QR Code no terminal.*

4.  **Execute em um dispositivo ou emulador:**
    * **Dispositivo Móvel:** Escaneie o QR Code com o aplicativo **Expo Go** (Android) ou o aplicativo Câmera (iOS).
    * **Emuladores (com o Metro rodando):** Pressione `a` no terminal para abrir no Emulador Android, ou `i` para abrir no Simulador iOS.

    Alternativamente, você pode usar os scripts diretos:
    ```bash
    # Iniciar no Android
    npm run android

    # Iniciar no iOS
    npm run ios

    # Iniciar na Web
    npm run web
    ```

---

## 👨‍💻 Autor

* **João Nascimento**
