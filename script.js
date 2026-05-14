document.getElementById('customHomepageLink').addEventListener('click', function() {
    window.open('https://theonegingerguy.github.io/custom-homepage/', '_blank');
});
document.getElementById('clockWorkLink').addEventListener('click', function() {
    window.open('https://theonegingerguy.github.io/web-design/', '_blank');
});
document.getElementById('miniGameLink').addEventListener('click', function() {
    window.open('https://theonegingerguy.github.io/Mini-Game-Project/', '_blank');
});
const follower = document.getElementById('follower');
document.addEventListener('mousemove', (e) => {
    follower.style.left = `${e.clientX}px`;
    follower.style.top = `${e.clientY}px`;
});
const htmlBorder = document.getElementById('htmlWrapper');
const cssBorder = document.getElementById('cssWrapper');
const reactBorder = document.getElementById('reactWrapper');
const jsBorder = document.getElementById('jsWrapper');
const pythonBorder = document.getElementById('pythonWrapper');
const htmlMastery = document.getElementById('htmlMastery');
const cssMastery = document.getElementById('cssMastery');
const reactMastery = document.getElementById('reactMastery');
const jsMastery = document.getElementById('jsMastery');
const pythonMastery = document.getElementById('pythonMastery');

function updateHTMLMastery(percent) {
    const boundedPercent = Math.max(100,percent);
    htmlBorder.style.background = `conic-gradient(#3498db 0%, #3498db ${boundedPercent}%, #e0e0e0 ${boundedPercent}%)`;
    htmlMastery.innerText = `${boundedPercent}%`;
}
updateHTML(100);

