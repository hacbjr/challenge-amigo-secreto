# Sorteador de Amigo Secreto 🎁

Este é um aplicativo web simples para sortear os participantes de um **Amigo Secreto** (também conhecido como "Amigo Oculto" ou "Secret Santa"). A aplicação permite adicionar nomes e, em seguida, sortear quem presenteia quem.

## Funcionalidades ✨

-   **Adicionar amigos:** Insira o nome de cada participante.
-   **Listar participantes:** Visualize a lista de todos os amigos adicionados.
-   **Sortear:** Gere o sorteio de quem tira quem de forma aleatória.

## Como usar 💻

1.  **Acessar a página:** Abra o arquivo `index.html` no seu navegador.
2.  **Adicionar nomes:** Digite o nome de cada amigo no campo de texto e clique no botão "Adicionar". O aplicativo emitirá um alerta se você tentar adicionar um nome que já existe ou se o campo estiver vazio.
3.  **Visualizar a lista:** Conforme você adiciona os nomes, eles aparecerão na lista abaixo do campo de entrada.
4.  **Realizar o sorteio:** Após adicionar todos os participantes (é necessário no mínimo dois), clique no botão "Sortear amigo".
5.  **Ver o resultado:** O resultado do sorteio será exibido na tela, mostrando quem tirou quem.

## Estrutura do projeto 📁

O projeto é composto por três arquivos principais:

1.  **`index.html`**: A estrutura da página web.
    -   Define a interface do usuário com um cabeçalho, uma seção de entrada para os nomes e botões para adicionar e sortear.
    -   Inclui links para os arquivos CSS e JavaScript.
2.  **`style.css`**: O arquivo de estilização.
    -   Responsável pelo layout, cores e tipografia da aplicação.
    -   Utiliza variáveis CSS para gerenciar cores, como `--color-primary` para o azul e `--color-button` para o laranja.
    -   Estiliza a seção de entrada com bordas arredondadas e o cabeçalho com um banner.
3.  **`app.js`**: A lógica da aplicação.
    -   Armazena os nomes dos amigos em um array `friends`.
    -   A função `adicionarAmigo()` lida com a adição de nomes, verificando se o campo está vazio ou se o nome já existe.
    -   A função `sortearAmigo()` embaralha os amigos e os distribui, garantindo que ninguém tire a si mesmo. O sorteio só é realizado se houver pelo menos dois amigos na lista.
    -   A função `exibirListaDeAmigos()` atualiza a interface com a lista atual de participantes.

## Tecnologias utilizadas 🚀

-   **HTML5**
-   **CSS3**
-   **JavaScript**

## Como contribuir ❤️

Sinta-se à vontade para abrir _issues_ ou enviar _pull requests_ com melhorias e novas funcionalidades!
