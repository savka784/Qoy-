#!/usr/bin/env python3
# telegram_bot.py - Серверный скрипт для отправки заявок в Telegram

BOT_TOKEN = '8506124010:AAEwnX9tbKnDOwaswbPxPyPEqR4gZyBg064'
CHAT_ID = '8563584190'

from flask import Flask, request
import requests
import os

app = Flask(__name__)

@app.route('/send_form', methods=['POST'])
def handle_form():
    try:
        # Получаем данные из формы
        data = request.form
        
        name = data.get('name', 'Не указано')
        phone = data.get('phone', 'Не указано')
        email = data.get('email', 'Не указано')
        event_type = data.get('event_type', 'Не указано')
        message = data.get('message', 'Не указано')
        source = data.get('source', 'Сайт')
        
        # Формируем красивое сообщение для Telegram
        text = f"🎫 *НОВАЯ ЗАЯВКА С САЙТА ХОЛЛА*\n\n"
        text += f"*👤 Имя:* {name}\n"
        text += f"*📞 Телефон:* `{phone}`\n"
        text += f"*📧 Email:* {email}\n"
        text += f"*🎭 Тип мероприятия:* {event_type}\n"
        text += f"*💬 Сообщение:*\n{message}\n\n"
        text += f"*📍 Источник:* {source}\n"
        text += f"*🕒 Время:* {request.remote_addr}"
        
        # Отправляем в Telegram
        url = f'https://api.telegram.org/bot{BOT_TOKEN}/sendMessage'
        payload = {
            'chat_id': CHAT_ID,
            'text': text,
            'parse_mode': 'Markdown'
        }
        
        response = requests.post(url, data=payload)
        response.raise_for_status()
        
        return '✅ Заявка успешно отправлена! Мы свяжемся с вами в течение 15 минут.', 200
        
    except Exception as e:
        print(f"Ошибка отправки в Telegram: {e}")
        return f'❌ Ошибка: {e}', 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port)