import os
import re
from flask import Flask, request, jsonify, render_template
from google import genai

app = Flask(__name__)

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError("La variable de entorno GEMINI_API_KEY no está configurada.")
client = genai.Client(api_key=api_key)

# Variable global para almacenar el nombre del usuario
user_name = None


def limpiar_respuesta(texto):
    """Limpia el texto generado por Gemini."""
    texto = re.sub(r'\*+', '', texto)
    texto = re.sub(r'\s+', ' ', texto)
    texto = re.sub(r'###\s*', '\n\n', texto)
    texto = re.sub(r'(\d+\.)', r'\n\n\1', texto)
    texto = re.sub(r'(")', r'\n\1', texto)
    texto = re.sub(r'\n{2,}', '\n\n', texto)
    texto = texto.strip()
    texto = texto.replace("\n", "<br>")
    return texto


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat")
def chat_page():
    return render_template("chat.html")


@app.route("/test-ansiedad")
def test_ansiedad():
    return render_template("test_ansiedad.html")


@app.route("/test-depresion")
def test_depresion():
    return render_template("test_depresion.html")

@app.route("/terminos")
def terminos():
    return render_template("terminos.html")

@app.route("/privacidad")
def privacidad():
    return render_template("privacidad.html")


@app.route('/chat', methods=['POST'])
def chat():
    """Maneja los mensajes del usuario."""
    global user_name
    user_input = request.json.get("message", "").strip()

    # Validación: mensaje vacío
    if not user_input:
        return jsonify({"response": "No entendí lo que dijiste, intenta de nuevo."})

    # Si aún no se ha capturado el nombre, lo guardamos y NO se llama a Gemini
    if user_name is None:
        user_name = user_input.capitalize()
        return jsonify({
            "response": f"Encantado de conocerte, {user_name}. ¿En qué puedo ayudarte hoy?"
        })

    # Si ya tenemos el nombre, sí usamos Gemini
    prompt = (
        f"Eres Sensoria, un asistente con inteligencia artificial empático y amable. "
        f"Tu tarea es ayudar a {user_name} con sus dudas o emociones, "
        f"manteniendo un tono natural, comprensivo y profesional.\n\n"
        f"{user_name} dice: {user_input}"
    )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )
        respuesta_bot = limpiar_respuesta(response.text)
        return jsonify({"response": respuesta_bot})

    except Exception as e:
        print("Error al generar respuesta:", e)
        return jsonify({
            "response": "Lo siento, hubo un problema al generar mi respuesta."
        })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", "5000")),
        debug=False,
    )


