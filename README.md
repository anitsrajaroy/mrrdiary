# Daily Events Diary (Flask + SQLite)

## 1. Requirements
- Python 3.9 or later
- pip

## 2. Create and activate a virtual environment (recommended)
Windows:
```bash
py -m venv venv
venv\\Scripts\\activate
```
macOS/Linux:
```bash
python3 -m venv venv
source venv/bin/activate
```

## 3. Install Flask
```bash
pip install -r requirements.txt
```

## 4. Run the project
```bash
python app.py
```
Open http://127.0.0.1:5000 in your browser.

The `diary.db` database and `events` table are created automatically the first time the app starts.

## Pages
- `/` - list all diary events
- `/add` - enter a new event
- `/view/1` - view event with ID 1
- `/edit/1` - edit event with ID 1
- `/delete/1` - delete route (POST only; use the Delete button)
- `/learn` - interactive, animated code explanation

## Database fields
- `id`: automatically generated unique ID
- `event_date`: date of the event
- `title`: event title
- `description`: optional notes

## Beginner notes
- `app.py` contains Flask routes and SQLite operations.
- `templates/` contains separate HTML/Jinja templates.
- `static/style.css` contains styling and animations.
- The explanation page lets you choose a file, click a line, and read its explanation.
- Before deploying publicly, set a strong secret key and turn off debug mode.
