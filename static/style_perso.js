const btnAcueille = document.getElementById('btn01')

btnAcueille.addEventListener('click', function() {
    window.location.href = "/"
})

stats.addEventListener('click', function(e) {
    e.stopPropagation();
    panel.classList.toggle("ouvert");
})
panel.addEventListener('click', function(event) {
    event.stopPropagation();
})

document.addEventListener('click', function() {
    panel.classList.add("ouvert")
})

perso.addEventListener('click', function() {
    window.location.href = "/personage"
})

stat.addEventListener('click', function(){
    window.location.href = "/Stats"
})

panelCi.addEventListener('click', function(e) {
    e.stopPropagation();
    Panel2.classList.toggle("open")
})

Panel2.addEventListener('click', function(even) {
    even.stopPropagation();
})

document.addEventListener('click', function() {
    Panel2.classList.add("ouvert")
})

btnCrea.addEventListener('click', function() {
    window.location.href = "/createur"
})

btnInfo.addEventListener('click', function() {
    window.location.href = "/info"
})

btnActu.addEventListener('click', function(e) {
    e.stopPropagation();
    Panel3.classList.toggle("ouvrir")
})

panel.addEventListener('click', function(events) {
    events.stopPropagation();
})

document.addEventListener('click', function() {
    Panel3.classList.add("ouvert")
})

actuButton.addEventListener('click', function() {
    window.location.href = "/actu"
}) 

leakButton.addEventListener('click', function() {
    window.location.href = "/leak"
})