from flask import Flask, render_template, request, redirect, url_for
app = Flask(__name__)

# @app.route('/')
# def index():
#     return render_template('index.html')


@app.route("/hello")
def hello_world():
    return "<p>Hello, World!</p>"


@app.route("/success/<name>")
def success(name):
    return "welcome %s!" %name 


@app.route("/", methods=['POST', 'GET'])
def index():
    if request.method == 'POST':
        user = request.form['name']
        return redirect(url_for('success', name=user))
    return render_template('index.html')
        




if __name__ == "__main__":
    app.run()