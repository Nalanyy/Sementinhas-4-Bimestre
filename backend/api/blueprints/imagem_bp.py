from flask import Blueprint, jsonify, url_for
from dao.imagem_dao import ImagemDAO

imagem_bp = Blueprint("imagem_bp", __name__)

@imagem_bp.route("/", methods=["GET"])
def listar_imagens():
    ImagemDAO.sincronizar_pasta()

    imagens = [
        url_for("static", filename=img.url.replace("/static/", ""), _external=True)
        for img in ImagemDAO.listar()
    ]
    return jsonify({"imagens": imagens})
