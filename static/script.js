const stats = document.getElementById('Statistique')
const panel = document.getElementById('monPanel')
const perso = document.getElementById('btnOption1')
const stat = document.getElementById('btnOption2')
const panelCi = document.getElementById('info')
const Panel2 = document.getElementById('Panelcrea')
const btnCrea = document.getElementById('btnO1')
const btnInfo = document.getElementById('btnO2')
const btnActu = document.getElementById('actu')
const Panel3 = document.getElementById('Panelactu')
const actuButton = document.getElementById('b1')
const leakButton = document.getElementById('b2')

stats.addEventListener("click", (e) => {
    e.stopPropagation();
    panel.classList.toggle("ouvert");
    Panel2.classList.remove("open");
    Panel3.classList.remove("ouvrir")
});

panel.addEventListener("click", (e) => {
    e.stopPropagation();
});

document.addEventListener("click", () => {
    panel.classList.remove("ouvert");
});

perso.addEventListener('click', function() {
    window.location.href = "/personage"
})

stat.addEventListener('click', function(){
    window.location.href = "/Stats"
})

panelCi.addEventListener("click", (event) => {
    event.stopPropagation();
    Panel2.classList.toggle("open");
    panel.classList.remove("ouvert");
    Panel3.classList.remove("ouvrir")
});

Panel2.addEventListener("click", (event) => {
    event.stopPropagation();
});

document.addEventListener("click", () => {
    Panel2.classList.remove("open");
});

btnCrea.addEventListener('click', function() {
    window.location.href = "/createur"
})

btnInfo.addEventListener('click', function() {
    window.location.href = "/info"
})

btnActu.addEventListener("click", (events) => {
    events.stopPropagation();
    Panel3.classList.toggle("ouvrir");
    Panel2.classList.remove("open");
    panel.classList.remove("ouvrir");
});

Panel3.addEventListener("click", (events) => {
    events.stopPropagation();
});

document.addEventListener("click", () => {
    Panel3.classList.remove("ouvrir");
});

const btnActualite = document.getElementById('b1')

btnActualite.addEventListener('click', function() {
    window.location.href = "/actu"
})

const btnLeak = document.getElementById('b2')

btnLeak.addEventListener('click', function() {
    window.location.href = "/leak"
})
