from flask import Flask, render_template, request, redirect, url_for, flash
import sqlite3
from datetime import date

app = Flask(__name__)
app.secret_key = "change-this-secret-key"
DATABASE = "diary.db"


def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def create_table():
    conn = get_db_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_date TEXT NOT NULL,
            title TEXT NOT NULL,
            description TEXT
        )
    """)
    conn.commit()
    conn.close()


@app.route("/")
def index():
    conn = get_db_connection()
    events = conn.execute(
        "SELECT * FROM events ORDER BY event_date DESC, id DESC"
    ).fetchall()
    conn.close()
    return render_template("index.html", events=events)


@app.route("/add", methods=["GET", "POST"])
def add_event():
    if request.method == "POST":
        event_date = request.form["event_date"]
        title = request.form["title"].strip()
        description = request.form["description"].strip()

        if not title:
            flash("Please enter an event title.")
            return redirect(url_for("add_event"))

        conn = get_db_connection()
        conn.execute(
            "INSERT INTO events (event_date, title, description) VALUES (?, ?, ?)",
            (event_date, title, description)
        )
        conn.commit()
        conn.close()

        flash("Event saved successfully.")
        return redirect(url_for("index"))

    return render_template("add_event.html", today=date.today().isoformat())


@app.route("/view/<int:event_id>")
def view_event(event_id):
    conn = get_db_connection()
    event = conn.execute(
        "SELECT * FROM events WHERE id = ?", (event_id,)
    ).fetchone()
    conn.close()

    if event is None:
        flash("Event not found.")
        return redirect(url_for("index"))

    return render_template("view_event.html", event=event)


@app.route("/edit/<int:event_id>", methods=["GET", "POST"])
def edit_event(event_id):
    conn = get_db_connection()
    event = conn.execute(
        "SELECT * FROM events WHERE id = ?", (event_id,)
    ).fetchone()

    if event is None:
        conn.close()
        flash("Event not found.")
        return redirect(url_for("index"))

    if request.method == "POST":
        event_date = request.form["event_date"]
        title = request.form["title"].strip()
        description = request.form["description"].strip()

        if not title:
            flash("Event title cannot be empty.")
            conn.close()
            return redirect(url_for("edit_event", event_id=event_id))

        conn.execute(
            "UPDATE events SET event_date = ?, title = ?, description = ? WHERE id = ?",
            (event_date, title, description, event_id)
        )
        conn.commit()
        conn.close()

        flash("Event updated successfully.")
        return redirect(url_for("index"))

    conn.close()
    return render_template("edit_event.html", event=event)


@app.route("/delete/<int:event_id>", methods=["POST"])
def delete_event(event_id):
    conn = get_db_connection()
    conn.execute("DELETE FROM events WHERE id = ?", (event_id,))
    conn.commit()
    conn.close()

    flash("Event deleted.")
    return redirect(url_for("index"))


@app.route("/learn")
def learn():
    return render_template("explain.html")


if __name__ == "__main__":
    create_table()
    app.run(debug=True)
