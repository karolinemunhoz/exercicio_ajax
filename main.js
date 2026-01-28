document.addEventListener('DOMContentLoaded', function () {
    const nameElement = document.querySelector('#name');
    const userNameElement = document.querySelector('#username');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link');

    fetch('https://api.github.com/users/karolinemunhoz')
        .then(function (res) {
            if (!res.ok) {
                throw new Error('Erro na requisição');
            }
            return res.json();
        })
        .then(function (json) {
            nameElement.innerText = json.name;
            userNameElement.innerText = json.login;
            avatarElement.src = json.avatar_url;
            followingElement.innerText = json.following;
            followersElement.innerText = json.followers;
            reposElement.innerText = json.public_repos;
            linkElement.href = json.html_url;
        })
        .catch(function (error) {
            console.error(error);
            nameElement.innerText = 'Erro ao carregar dados';
        });
});
