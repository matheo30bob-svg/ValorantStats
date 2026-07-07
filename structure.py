from flask import Flask, request, render_template, redirect

app = Flask(__name__)

@app.route("/")
def accueil():
    return render_template("index.html")

@app.route("/personage")
def stat_perso():
    return render_template("perso.html")

@app.route("/Stats")
def stats_arme():
    return render_template("stat_arme.html")

@app.route("/createur")
def createur():
    return render_template("createur.html")

@app.route("/info")
def information():
    return render_template("info.html")

@app.route("/actu")
def actualite():
    return render_template("actu.html")

@app.route("/leak")
def leak():
    return render_template("leak.html")

if __name__ == '__main__':
    app.run(debug=True)