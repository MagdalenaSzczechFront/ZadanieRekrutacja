const searchLeagues = () => {
    const searchInput = document.getElementById('search-input');
    const leagueBoxNotFound = document.getElementById('league-box-not-found');

    // nasłuchiwanie zmian w inpucie
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase()
        // zmienna do określenia czy są jakieś wyniki wyszukiwania
        let isResults = false;

        document.querySelectorAll('.league-box').forEach(article => {
            const nameEl = article.querySelector('h3');
            if (!nameEl) return;

            const name = nameEl.textContent.toLowerCase();

            // jeśli znajdzie to zostawia blok widoczny i ustawia zmienną na true
            if (name.includes(query)) {
                article.style.display = '';
                isResults = true;
            } else {
                // jak nie to ukrywa blok
                article.style.display = 'none';
            }
        });

        if (isResults) {
            // jak są wyniki to ten blok nie musi byc widoczny
            leagueBoxNotFound.style.display = 'none';
        } else {
            // jak nie ma wyników to wyświetlamy że nie znaleziono i co użytkownik wpisał w polu inputa
            leagueBoxNotFound.style.display = 'flex';
            const leagueBoxNotFoundTitle = leagueBoxNotFound.querySelector('p');
            leagueBoxNotFoundTitle.textContent =  `No teams found matching "${searchInput.value}"`;
        }
    });
}

export default searchLeagues;
