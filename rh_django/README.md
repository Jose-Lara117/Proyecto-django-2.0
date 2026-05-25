# rh_django

Proyecto ejemplo Django REST Framework para gestionar empleados.

Instrucciones rápidas:

1. Crear y activar virtualenv

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1  # PowerShell
```

2. Instalar dependencias

```powershell
pip install -r requirements.txt
```

3. Crear base de datos MySQL `rh_db` y aplicar migraciones

SQL:
```sql
CREATE DATABASE rh_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Comandos Django:
```powershell
python manage.py makemigrations empleados
python manage.py migrate
python manage.py runserver 8080
```

Frontend (Vite React):
```powershell
cd frontend
npm install
npm run dev
```
# rh_django

Proyecto ejemplo Django REST Framework para gestionar empleados.

Instrucciones rápidas:

1. Crear y activar virtualenv

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1  # PowerShell
```

2. Instalar dependencias

```powershell
pip install -r requirements.txt
```

3. Crear base de datos MySQL `rh_db` y aplicar migraciones

SQL:
```sql
CREATE DATABASE rh_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Comandos Django:
```powershell
python manage.py makemigrations empleados
python manage.py migrate
python manage.py runserver 8080
```

Frontend (Vite React):
```powershell
cd frontend
npm install
npm run dev
```
