import logging
import smtplib
from email.message import EmailMessage
from flask import current_app

logger = logging.getLogger(__name__)


def send_contact_notification(full_name: str, sender_email: str, subject: str, message: str) -> bool:
    if not current_app.config.get('MAIL_ENABLED'):
        return False

    server = current_app.config.get('MAIL_SERVER')
    port = current_app.config.get('MAIL_PORT', 587)
    username = current_app.config.get('MAIL_USERNAME')
    password = current_app.config.get('MAIL_PASSWORD')
    default_sender = current_app.config.get('MAIL_DEFAULT_SENDER') or username
    recipient = current_app.config.get('MAIL_RECIPIENT')

    if not (server and username and password and recipient):
        logger.warning('MAIL_ENABLED is true, but SMTP credentials are incomplete.')
        return False

    try:
        msg = EmailMessage()
        msg['Subject'] = f'[Portfolio Contact] {subject}'
        msg['From'] = default_sender
        msg['To'] = recipient
        msg['Reply-To'] = sender_email
        msg.set_content(
            f'New contact message received on your portfolio.\n\n'
            f'Name: {full_name}\n'
            f'Email: {sender_email}\n'
            f'Subject: {subject}\n\n'
            f'Message:\n{message}\n'
        )

        with smtplib.SMTP(server, port, timeout=10) as smtp:
            if current_app.config.get('MAIL_USE_TLS', True):
                smtp.starttls()
            smtp.login(username, password)
            smtp.send_message(msg)
        return True
    except Exception as exc:  # pragma: no cover
        logger.exception('Failed to send contact email notification: %s', exc)
        return False
