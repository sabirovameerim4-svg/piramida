from flask import Flask, render_template, request, jsonify
import random

app = Flask(__name__, template_folder='.', static_folder='.', static_url_path='')

players = [
    "Jisoo",
    "Minji",
    "Sooah",
    "Yuna",
    "Nari",
    "Hana",
    "Mina",
    "Seoyeon",
    "Ara",
    "Jiyeon"
]

votes = {player: 0 for player in players}

@app.route('/')
def home():
    return render_template('index.html', players=players)

@app.route('/vote', methods=['POST'])
def vote():
    data = request.json
    target = data.get('target')

    if target in votes:
        votes[target] += 1

    ranking = sorted(votes.items(), key=lambda x: x[1], reverse=True)

    return jsonify({
        'ranking': ranking
    })

@app.route('/reset', methods=['POST'])
def reset():
    global votes
    votes = {player: 0 for player in players}

    return jsonify({'success': True})

if __name__ == '__main__':
    app.run(debug=True) 