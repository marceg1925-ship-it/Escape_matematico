from flask import Flask, render_template
from preguntas import preguntas

app = Flask(__name__)

@app.route("/")
def inicio():
    return render_template("index.html")

@app.route("/juego")
def juego():
    return render_template("juego.html", preguntas=preguntas)

@app.route("/ganar")
def ganar():
    return render_template("ganar.html")

@app.route("/perder")
def perder():
    return render_template("perder.html")

if __name__ == "__main__":
    app.run(debug=True)