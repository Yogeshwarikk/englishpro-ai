import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'englishpro.settings')

application = get_wsgi_application()

# Auto setup on first deploy
try:
    from django.core.management import call_command
    from django.db import connection
    tables = connection.introspection.table_names()
    if 'users_user' not in tables:
        call_command('migrate', verbosity=0)
        call_command('seed_data', verbosity=0)
        print("✅ Database setup complete!")
except Exception as e:
    print(f"Setup error: {e}")
