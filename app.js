let friends = [];

function adicionarAmigo() {
    let friendInput = document.getElementById('amigo');
    let friendName = friendInput.value.trim();

    if (friendName === '') {
        alert('Por favor, insira um nome válido.');
        return;
    }

    if (friends.includes(friendName)) {
        alert('Este nome já foi adicionado.');
        return;
    }

    friends.push(friendName);
    exibirListaDeAmigos();
    friendInput.value = '';
}

function exibirListaDeAmigos() {
    let friendListElement = document.getElementById('listaAmigos');
    friendListElement.innerHTML = '';
    friends.forEach(name => {
        let li = document.createElement('li');
        li.textContent = name;
        friendListElement.appendChild(li);
    });
}

function sortearAmigo() {
    if (friends.length < 2) {
        alert('Adicione pelo menos dois amigos para o sorteio.');
        return;
    }

    let shuffledFriends = [...friends];
    for (let i = shuffledFriends.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledFriends[i], shuffledFriends[j]] = [shuffledFriends[j], shuffledFriends[i]];
    }

    let resultElement = document.getElementById('resultado');
    resultElement.innerHTML = '';

    for (let i = 0; i < shuffledFriends.length; i++) {
        let giver = shuffledFriends[i];
        let receiver = shuffledFriends[(i + 1) % shuffledFriends.length];
        
        let p = document.createElement('p');
        p.textContent = `${giver} -> ${receiver}`;
        resultElement.appendChild(p);
    }
}
