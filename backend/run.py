import os
import click
from app import create_app
from app.services.seed_service import seed_database

app = create_app(os.getenv('FLASK_ENV', 'development'))


@app.cli.command('seed')
def seed_command():
    """Idempotently seed authentic portfolio records into the configured database."""
    seed_database()
    click.echo('Database seed completed safely.')


if __name__ == '__main__':
    port = int(os.getenv('PORT', '5000'))
    debug = app.config.get('DEBUG', False)
    app.run(host='0.0.0.0', port=port, debug=debug)
