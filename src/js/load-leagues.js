import drawChart from "./chart-league.js";
import searchLeagues from "./search-leagues.js";
let loaded = false;

const loadLeagues = async () => {
    const leagueBoxWrapper = document.getElementById('league-box__wrapper');

    try {
        // pobieram dane z api
        const data = await fetch('https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=4328&s=2024-2025');
        const leagues = await data.json();

        // czyszczę placeholdery
        leagueBoxWrapper.innerHTML = '';

        // tworzę bloki
        leagues.table.forEach(league => {

            // po kolei dodaję całą strukturę HTML i uzupełniam danymi
            const leagueBox = document.createElement('div');
            leagueBox.className = 'league-box';

            const leagueBoxTop = document.createElement('div');
            leagueBoxTop.className = 'league-box__top';
            leagueBox.appendChild(leagueBoxTop);

            const leagueBoxIndexArea = document.createElement('div');
            leagueBoxIndexArea.className = 'league-box__index-area';
            leagueBoxTop.appendChild(leagueBoxIndexArea);

            const leagueBoxIndex = document.createElement('span');
            leagueBoxIndex.className = 'league-box__index';
            leagueBoxIndex.textContent = league.intRank;
            leagueBoxIndexArea.appendChild(leagueBoxIndex);

            const leagueBoxContentArea = document.createElement('div');
            leagueBoxContentArea.className = 'league-box__content-area';
            leagueBoxTop.appendChild(leagueBoxContentArea);

            const leagueBoxTeam = document.createElement('div');
            leagueBoxTeam.className = 'league-box__team';
            leagueBoxContentArea.appendChild(leagueBoxTeam);

            const leagueBoxTeamImg = document.createElement('img');
            leagueBoxTeamImg.className = 'league-box__team-img';
            leagueBoxTeamImg.src = league.strBadge;
            leagueBoxTeamImg.alt = league.strTeam;
            leagueBoxTeam.appendChild(leagueBoxTeamImg);

            const leagueBoxTeamTitle = document.createElement('h3');
            leagueBoxTeamTitle.className = 'league-box__team-title';
            leagueBoxTeamTitle.textContent = league.strTeam;
            leagueBoxTeam.appendChild(leagueBoxTeamTitle);

            const leagueBoxScore = document.createElement('div');
            leagueBoxScore.className = 'league-box__score';
            leagueBoxContentArea.appendChild(leagueBoxScore);

            const leagueBoxScoreChart = document.createElement('div');
            leagueBoxScoreChart.className = 'league-box__score-chart';
            leagueBoxScoreChart.dataset.w = league.intWin;
            leagueBoxScoreChart.dataset.d = league.intDraw;
            leagueBoxScoreChart.dataset.l = league.intLoss;
            leagueBoxScore.appendChild(leagueBoxScoreChart);

            const leagueBoxScoreText = document.createElement('div');
            leagueBoxScoreText.className = 'league-box__score-text';
            leagueBoxScore.appendChild(leagueBoxScoreText);

            const leagueBoxScoreText1 = document.createElement('span');
            leagueBoxScoreText1.textContent = 'W: ' + league.intWin;
            leagueBoxScoreText.appendChild(leagueBoxScoreText1);

            const leagueBoxScoreText2 = document.createElement('span');
            leagueBoxScoreText2.textContent = 'D: ' + league.intDraw;
            leagueBoxScoreText.appendChild(leagueBoxScoreText2);

            const leagueBoxScoreText3 = document.createElement('span');
            leagueBoxScoreText3.textContent = 'L: ' + league.intLoss;
            leagueBoxScoreText.appendChild(leagueBoxScoreText3);

            const leagueBoxTeamForm = document.createElement('div');
            leagueBoxTeamForm.className = 'league-box__team-form';
            leagueBoxContentArea.appendChild(leagueBoxTeamForm);

            const leagueBoxTeamFormLabel = document.createElement('span');
            leagueBoxTeamFormLabel.className = 'league-box__team-form-label';
            leagueBoxTeamFormLabel.textContent = league.intPoints + ' PTS';
            leagueBoxTeamForm.appendChild(leagueBoxTeamFormLabel);

            const leagueBoxBottom = document.createElement('div');
            leagueBoxBottom.className = 'league-box__bottom';
            leagueBox.appendChild(leagueBoxBottom);

            const leagueBoxTeamFormSummary = document.createElement('div');
            leagueBoxTeamFormSummary.className = 'league-box__team-form-box league-box__team-form-summary';
            leagueBoxBottom.appendChild(leagueBoxTeamFormSummary);

            const leagueBoxTeamFormSummaryTitle = document.createElement('span');
            leagueBoxTeamFormSummaryTitle.className = 'league-box__team-form-summary-title';
            leagueBoxTeamFormSummaryTitle.textContent = 'Form:';
            leagueBoxTeamFormSummary.appendChild(leagueBoxTeamFormSummaryTitle);

            const leagueBoxTeamFormSummaryLabelWrapper = document.createElement('span');
            leagueBoxTeamFormSummaryLabelWrapper.className = 'league-box__team-form-summary-label-wrapper';
            leagueBoxTeamFormSummary.appendChild(leagueBoxTeamFormSummaryLabelWrapper);

            // muszę stwierdzić w zależności od znaku jaką klasę dodać (backgroundy)
            const mapLabelColor = {
                D: 'league-box__team-form-summary-label league-box__team-form-summary-label--gray',
                L: 'league-box__team-form-summary-label league-box__team-form-summary-label--red',
                W: 'league-box__team-form-summary-label league-box__team-form-summary-label--green'
            };

            [...league.strForm].reverse().forEach(char => {
                const span = document.createElement('span');
                span.className = mapLabelColor[char] || '';
                span.textContent = char;
                leagueBoxTeamFormSummaryLabelWrapper.appendChild(span);
            });

            const leagueBoxTeamFormBox1 = document.createElement('div');
            leagueBoxTeamFormBox1.className = 'league-box__team-form-box';
            leagueBoxBottom.appendChild(leagueBoxTeamFormBox1);

            const leagueBoxTeamFormBox1Title = document.createElement('div');
            leagueBoxTeamFormBox1Title.className = 'league-box__team-form-box-title';
            leagueBoxTeamFormBox1Title.textContent = 'Goals for:';
            leagueBoxTeamFormBox1.appendChild(leagueBoxTeamFormBox1Title);

            const leagueBoxTeamFormBox1Score = document.createElement('div');
            leagueBoxTeamFormBox1Score.className = 'league-box__team-form-box-score';
            leagueBoxTeamFormBox1Score.textContent = league.intGoalsFor;
            leagueBoxTeamFormBox1.appendChild(leagueBoxTeamFormBox1Score);

            const leagueBoxTeamFormBox2 = document.createElement('div');
            leagueBoxTeamFormBox2.className = 'league-box__team-form-box';
            leagueBoxBottom.appendChild(leagueBoxTeamFormBox2);

            const leagueBoxTeamFormBox2Title = document.createElement('div');
            leagueBoxTeamFormBox2Title.className = 'league-box__team-form-box-title';
            leagueBoxTeamFormBox2Title.textContent = 'Goals against:';
            leagueBoxTeamFormBox2.appendChild(leagueBoxTeamFormBox2Title);

            const leagueBoxTeamFormBox2Score = document.createElement('div');
            leagueBoxTeamFormBox2Score.className = 'league-box__team-form-box-score';
            leagueBoxTeamFormBox2Score.textContent = league.intGoalsAgainst;
            leagueBoxTeamFormBox2.appendChild(leagueBoxTeamFormBox2Score);

            const leagueBoxTeamFormBox3 = document.createElement('div');
            leagueBoxTeamFormBox3.className = 'league-box__team-form-box';
            leagueBoxBottom.appendChild(leagueBoxTeamFormBox3);

            const leagueBoxTeamFormBox3Title = document.createElement('div');
            leagueBoxTeamFormBox3Title.className = 'league-box__team-form-box-title';
            leagueBoxTeamFormBox3Title.textContent = 'Goals difference:';
            leagueBoxTeamFormBox3.appendChild(leagueBoxTeamFormBox3Title);

            const leagueBoxTeamFormBox3Score = document.createElement('div');
            leagueBoxTeamFormBox3Score.className = 'league-box__team-form-box-score';
            leagueBoxTeamFormBox3Score.textContent = league.intGoalDifference;
            leagueBoxTeamFormBox3.appendChild(leagueBoxTeamFormBox3Score);

            leagueBoxWrapper.appendChild(leagueBox);

            drawChart();
        });
        searchLeagues();
    } catch (error) {
        // jeśli występuje błąd to dodajemy informację
        leagueBoxWrapper.innerHTML = '';

        const leagueBoxError = document.createElement('div');
        leagueBoxError.className = 'league-box league-error';

        const leagueBoxErrorDiv = document.createElement('div');
        leagueBoxError.appendChild(leagueBoxErrorDiv);

        const leagueBoxErrorImg = document.createElement('img');
        leagueBoxErrorImg.src = 'assets/icons/icon-error.svg';
        leagueBoxErrorImg.alt = 'Not found icon';
        leagueBoxErrorDiv.appendChild(leagueBoxErrorImg);

        const leagueBoxErrorText = document.createElement('p');
        leagueBoxErrorText.className = 'league-error__text';
        leagueBoxErrorText.textContent = 'There was a problem. Please try again later.';
        leagueBoxErrorDiv.appendChild(leagueBoxErrorText);

        leagueBoxWrapper.appendChild(leagueBoxError);

        console.error(error);
    }
}

const scrollLoadLeagues = async () => {
    window.addEventListener('scroll', () => {
        // sprawdzam czy loaded (żeby nie powielać zapytania za każdym razem jak jest scroll) i czy jest scroll na widoku 100px
        if (!loaded && window.scrollY > 100) {
            loaded = true;
            loadLeagues();
        }
    });
}

export default scrollLoadLeagues;
