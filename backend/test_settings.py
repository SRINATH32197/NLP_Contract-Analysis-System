import sys
from pathlib import Path

# Add current dir to sys.path to find 'app'
sys.path.append(str(Path.cwd()))

try:
    from app.core.config import settings
    print(f"SUCCESS: settings loaded. APP_NAME={settings.APP_NAME}")
except Exception as e:
    import traceback
    traceback.print_exc()
