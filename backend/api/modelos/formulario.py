from banco_dados.db_sqlite import bd

class Formulario(bd.Model):
    id = bd.Column(bd.Integer, primary_key=True)
    nome = bd.Column(bd.String(100), nullable=False)
    email = bd.Column(bd.String(100), nullable=False)
    telefone = bd.Column(bd.String(50))
    mensagem = bd.Column(bd.String(300))

    def converte_para_dicionario(self):
        return {
            "id": self.id,
            "nome": self.nome,
            "email": self.email,
            "telefone": self.telefone,
            "mensagem": self.mensagem
        }
