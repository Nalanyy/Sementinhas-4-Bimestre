import os
from modelos.imagem import Imagem
from banco_dados.db_sqlite import bd

PASTA_IMAGENS = "static/img" 

class ImagemDAO:
    @staticmethod
    def listar():
        return Imagem.query.all()

    @staticmethod
    def adicionar(url):
        if not Imagem.query.filter_by(url=url).first():
            img = Imagem(url=url)
            bd.session.add(img)
            bd.session.commit()
            return img
        return None

    @staticmethod
    def sincronizar_pasta():
        for arquivo in os.listdir(PASTA_IMAGENS):
            if arquivo.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".gif")):
                url = f"/static/img/{arquivo}"
                ImagemDAO.adicionar(url)
