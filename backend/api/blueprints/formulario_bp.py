from flask import Blueprint, request, jsonify
from dao.formulario_dao import FormularioDAO

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

formulario_bp = Blueprint("formulario", __name__)

EMAIL_REMETENTE = "ifprojetosementinhas@gmail.com"
SENHA_EMAIL = "iibo wdzf npma xrbo"
EMAIL_DESTINO = "ifprojetosementinhas@gmail.com"


@formulario_bp.route("/", methods=["POST"])
def receber_formulario():
    try:
        print("Rota chamada!") 
        dados = request.get_json()
        print("Dados recebidos:", dados)

        if not dados:
            return jsonify({
                "status": "erro",
                "mensagem": "Nenhum dado recebido."
            }), 400

  
        nome = dados.get("nome", "").strip()
        email_usuario = dados.get("email", "").strip()
        telefone = dados.get("telefone", "").strip()
        mensagem = dados.get("mensagem", "").strip()

      
        if not nome or not email_usuario or not telefone or not mensagem:
            return jsonify({
                "status": "erro",
                "mensagem": "Preencha todos os campos!"
            }), 400

        registro = FormularioDAO.inserir(nome, email_usuario, telefone, mensagem)
        print(f"Registro salvo no banco com ID {registro.id}")

   
        assunto = f"Nova mensagem enviada por {nome}"
        corpo = (
            f"Nome: {nome}\n"
            f"Email: {email_usuario}\n"
            f"Telefone: {telefone}\n"
            f"Mensagem:\n{mensagem}\n\n"
            f"(ID do registro no banco: {registro.id})"
        )

        msg = MIMEMultipart() #Cria um objeto MIMEMultipart
        msg["From"] = EMAIL_REMETENTE
        msg["To"] = EMAIL_DESTINO
        msg["Subject"] = assunto
        msg.attach(MIMEText(corpo, "plain"))

        servidor = smtplib.SMTP("smtp.gmail.com", 587)
        servidor.starttls() #inicia uma conexão segura (TLS)
        servidor.login(EMAIL_REMETENTE, SENHA_EMAIL)
        servidor.sendmail(EMAIL_REMETENTE, EMAIL_DESTINO, msg.as_string())
        servidor.quit()
        print("Email enviado com sucesso!")

        return jsonify({
            "status": "sucesso",
            "mensagem": "Formulário enviado e salvo com sucesso!"
        })

    except Exception as e:
        print("Erro ao processar o formulário:", e)
        return jsonify({
            "status": "erro",
            "mensagem": "Erro ao processar o formulário."
        }), 500


@formulario_bp.route("/todos", methods=["GET"])
def listar_formularios():
    try:
        registros = FormularioDAO.listar_todos()
        lista = [reg.converte_para_dicionario() for reg in registros]
        return jsonify({
            "status": "sucesso",
            "mensagens": lista
        })
    except Exception as e:
        print("Erro ao listar formulários:", e)
        return jsonify({
            "status": "erro",
            "mensagem": "Não foi possível listar as mensagens."
        }), 500
