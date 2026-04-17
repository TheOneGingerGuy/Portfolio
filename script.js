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
