const raptors = [
    { name: "صقر", img: "123.jpeg", wiki: "https://ar.wikipedia.org/wiki/صقر" },
    { name: "نسر", img: "ne.jpeg", wiki: "https://ar.wikipedia.org/wiki/نسر" },
    { name: "بومة", img: "owl.jpeg", wiki: "https://ar.wikipedia.org/wiki/بومة" }
];
const songbirds = [
    { name: "بلبل", img: "bulbul.jpeg", wiki: "https://ar.wikipedia.org/wiki/بلبل" },
    { name: "كناري", img: "canary.jpeg", wiki: "https://ar.wikipedia.org/wiki/كناري" },
    { name: "حسون", img: "goldf.jpeg", wiki: "https://ar.wikipedia.org/wiki/حسون_أوراسي" }
];
const waterbirds = [
    { name: "بطة", img: "duck.jpeg", wiki: "https://ar.wikipedia.org/wiki/بط" },
    { name: "بجع", img: "pelican.jpeg", wiki: "https://ar.wikipedia.org/wiki/بجع" },
    { name: "بطريق", img: "penguin.jpeg", wiki: "https://ar.wikipedia.org/wiki/بطريق" }
];
function displayCategory(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = data.map(bird => `
        <div class="sound-item">
            <img src="${bird.img}" alt="${bird.name}" class="bird-img" style="width:100%; border-radius:10px;">
            <div class="sound-info">
                <h3 style="margin:10px 0;">${bird.name}</h3>
                <a href="${bird.wiki}" target="_blank" class="wiki-link" style="text-decoration:none; color:#3e5435; font-weight:bold;">قراءة المزيد في ويكيبيديا ←</a>
            </div>
        </div>
    `).join('');
}
displayCategory(raptors, 'raptors-grid');
displayCategory(songbirds, 'sounds-grid');
displayCategory(waterbirds, 'waterbirds-grid');