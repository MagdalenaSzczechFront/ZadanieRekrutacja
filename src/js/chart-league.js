const drawChart = () => {
    document.querySelectorAll('.league-box__score-chart').forEach(el => {
        const item1 = parseInt(el.dataset.w, 10);
        const item2 = parseInt(el.dataset.d, 10);
        const item3 = parseInt(el.dataset.l, 10);

        const total = item1 + item2 + item3;

        const p1 = (item1 / total) * 100;
        const p2 = (item2 / total) * 100;

        el.style.background = `
            linear-gradient(
                to right,
                #0EBCA7 0% ${p1}%,
                #94A3B8 ${p1}% ${p1 + p2}%,
                #F45B69 ${p1 + p2}% 100%
            )
        `;
    });
}

export default drawChart;
