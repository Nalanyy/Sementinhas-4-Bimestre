from modelos.formulario import Formulario
from banco_dados.db_sqlite import bd

class FormularioDAO:

    @staticmethod
    def inserir(nome, email, telefone, mensagem):
        form = Formulario(
            nome=nome,
            email=email,
            telefone=telefone,
            mensagem=mensagem
        )
        bd.session.add(form)
        bd.session.commit()
        return form

    @staticmethod
    def listar_todos():
        return Formulario.query.all()
