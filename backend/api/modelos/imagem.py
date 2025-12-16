from banco_dados.db_sqlite import bd

class Imagem(bd.Model):
    __tablename__ = "imagens"

    id = bd.Column(bd.Integer, primary_key=True)
    url = bd.Column(bd.String(255), nullable=False)  
