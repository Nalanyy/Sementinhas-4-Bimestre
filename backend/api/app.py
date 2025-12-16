from flask import Flask
from flask_cors import CORS

from banco_dados.db_sqlite import bd
from modelos.formulario import Formulario
from blueprints.formulario_bp import formulario_bp
from blueprints.imagem_bp import imagem_bp




app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///banco.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

bd.init_app(app)

with app.app_context():
    bd.create_all()

app.register_blueprint(formulario_bp, url_prefix="/api/formulario")
app.register_blueprint(imagem_bp, url_prefix="/api/imagens")

if __name__ == "__main__":
    app.run(port=5005, debug=True)
