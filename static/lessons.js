// Interactive line-by-line code explanations for the Daily Events Diary.
document.addEventListener("DOMContentLoaded", () => {
const lessons = {
app: {
title: "app.py",
lines: [
["from flask import Flask, render_template, request, redirect, url_for, flash", "Import Flask tools", "Flask creates the web application. render_template displays HTML pages. request reads form data. redirect and url_for move the browser to another route. flash displays a short message.", "Imports make features from Python packages available in this file."],
["import sqlite3", "Import SQLite", "sqlite3 is Python's built-in library for working with an SQLite database. No separate database server is needed.", "SQLite stores the diary entries in a local file."],
["from datetime import date", "Import date", "The date class helps us get today's date and place it in the Add Event form.", "The date is formatted as YYYY-MM-DD for an HTML date input."],
["app = Flask(__name__)", "Create the Flask app", "This creates the Flask application object. Flask uses it to manage routes, configuration, and requests.", "The variable app is used by the route decorators below."],
["app.secret_key = \"change-this-secret-key\"", "Set a secret key", "Flask uses this key to protect session-based features such as flash messages. Change it to a private random value before deployment.", "Do not publish a real production secret key in public code."],
["DATABASE = \"diary.db\"", "Choose the database file", "The SQLite database will be stored in a file named diary.db in the project folder.", "The database file is created automatically when the app first runs."],
["def get_db_connection():", "Define a database helper", "This function opens a connection to the SQLite database. Reusing a helper avoids repeating the connection code.", "A function runs when it is called, not merely when it is defined."],
["conn = sqlite3.connect(DATABASE)", "Open the database", "sqlite3.connect opens diary.db. If the file does not exist, SQLite creates it.", "conn represents the active database connection."],
["conn.row_factory = sqlite3.Row", "Read rows by column name", "This setting lets us access a result using names such as event[\"title\"] instead of only numeric positions.", "It makes database code easier for beginners to read."],
["return conn", "Return the connection", "The function gives the open connection back to the route that called it.", "The caller must close the connection after database work."],
["def create_table():", "Create the table function", "This function prepares the events table. It is called when the Python file is run directly.", "A table stores records in rows and fields in columns."],
["conn.execute(\"\"\"", "Start SQL command", "execute sends an SQL statement to SQLite. The triple quote allows a multi-line SQL statement.", "SQL is the language used to create and work with database tables."],
["CREATE TABLE IF NOT EXISTS events (", "Create events table", "Create a table called events only if it does not already exist. This prevents an error when the app starts again.", "IF NOT EXISTS protects existing diary entries."],
["id INTEGER PRIMARY KEY AUTOINCREMENT,", "Create the ID field", "Each event gets a unique integer ID. AUTOINCREMENT makes SQLite generate the next ID automatically.", "The ID is used to view, edit, or delete one specific event."],
["event_date TEXT NOT NULL,", "Create the date field", "This field stores the event date as text. NOT NULL means a date must be provided.", "The HTML date input sends a YYYY-MM-DD value."],
["title TEXT NOT NULL,", "Create the title field", "This field stores the event title and cannot be empty in the database.", "The form also marks the title as required."],
["description TEXT", "Create the description field", "This field stores extra notes. It can be empty because it has no NOT NULL rule.", "A short event can be saved without a description."],
["))", "Finish the table command", "The brackets close the table definition and the execute call.", "Matching brackets are important in SQL and Python."],
["conn.commit()", "Save table changes", "commit permanently saves the table creation operation to the database file.", "Database changes should be committed."],
["conn.close()", "Close the connection", "Closing releases the database connection after the work is complete.", "Close connections when you no longer need them."],
["@app.route(\"/\")", "Define the home URL", "This decorator connects the website home page / to the index function.", "A route maps a URL to a Python function."],
["def index():", "Home page function", "When a visitor opens /, Flask runs this function.", "The function will retrieve all diary events."],
["conn = get_db_connection()", "Connect to database", "Call the helper function to open diary.db.", "The returned connection is stored in conn."],
["events = conn.execute(\"SELECT * FROM events ORDER BY event_date DESC, id DESC\").fetchall()", "Read all events", "SELECT * reads every column from events. ORDER BY sorts newest dates first. fetchall returns all matching rows.", "DESC means descending order."],
["conn.close()", "Close database connection", "The query is complete, so the connection can be closed.", "The event data remains available in the Python variable events."],
["return render_template(\"index.html\", events=events)", "Display the home page", "Flask renders index.html and passes the events list to the template. The HTML template uses a loop to display each event.", "The name events becomes available inside the Jinja template."],
["@app.route(\"/add\", methods=[\"GET\", \"POST\"])", "Allow form display and submission", "GET displays the empty form. POST is used when the user submits the form.", "One route can handle both showing and processing a form."],
["if request.method == \"POST\":", "Check form submission", "This condition checks whether the browser sent form data using POST.", "The GET request follows the code after this if block."],
["event_date = request.form[\"event_date\"]", "Read the date field", "request.form reads the value submitted by the HTML input named event_date.", "The HTML name attribute must match this key."],
["title = request.form[\"title\"].strip()", "Read and clean title", "Read the title and remove spaces from its beginning and end.", "strip prevents a title made only of spaces."],
["description = request.form[\"description\"].strip()", "Read description", "Get the notes entered in the textarea and remove extra outer spaces.", "An empty description is allowed."],
["if not title:", "Validate the title", "If title is empty, show a message and return the user to the Add Event page.", "Basic validation prevents blank event titles."],
["conn.execute(\"INSERT INTO events (event_date, title, description) VALUES (?, ?, ?)\", (event_date, title, description))", "Insert a new event", "INSERT adds a new row. The question marks are placeholders; values are supplied separately to safely pass user input.", "Parameterized SQL helps prevent SQL injection."],
["conn.commit()", "Save the new event", "commit writes the inserted event to diary.db.", "Without commit, the change may not be saved."],
["conn.close()", "Close the connection", "The insert operation is finished, so close the connection.", "Always close database connections after use."],
["flash(\"Event saved successfully.\")", "Show success message", "flash stores a one-time message that base.html displays after the redirect.", "The message is shown on the next page load."],
["return redirect(url_for(\"index\"))", "Return to the diary list", "url_for builds the home route URL, and redirect sends the browser there.", "Using url_for avoids hard-coding URLs."],
["return render_template(\"add_event.html\", today=date.today().isoformat())", "Show the Add Event form", "For a GET request, render the form and pass today's date in YYYY-MM-DD format.", "The date field can use this value as its default."],
["@app.route(\"/view/<int:event_id>\")", "Create a view route", "The URL contains an integer event ID, for example /view/3.", "Flask places that number into the event_id argument."],
["event = conn.execute(\"SELECT * FROM events WHERE id = ?\", (event_id,)).fetchone()", "Find one event", "The WHERE condition selects the row whose ID matches the URL. fetchone returns one row or None.", "The question mark safely receives event_id."],
["if event is None:", "Check whether it exists", "If no row has that ID, show a message and return to the diary list.", "This avoids trying to display a missing event."],
["return render_template(\"view_event.html\", event=event)", "Display one event", "Pass the selected database row to view_event.html.", "The template can read event['title'], event['event_date'], and event['description']."],
["@app.route(\"/edit/<int:event_id>\", methods=[\"GET\", \"POST\"])", "Create an edit route", "GET displays the existing values. POST receives the changed values.", "The event ID tells Flask which record to update."],
["conn.execute(\"UPDATE events SET event_date = ?, title = ?, description = ? WHERE id = ?\", (event_date, title, description, event_id))", "Update the selected event", "UPDATE changes the date, title, and description for the row with the matching ID.", "The WHERE clause is essential; without it, every row could be updated."],
["@app.route(\"/delete/<int:event_id>\", methods=[\"POST\"])", "Create a delete route", "This route accepts POST only. The list page submits a small form to delete the chosen event.", "Using POST avoids deleting data just by opening a link."],
["conn.execute(\"DELETE FROM events WHERE id = ?\", (event_id,))", "Delete one event", "DELETE removes the row whose ID matches event_id.", "The WHERE condition ensures only one selected event is deleted."],
["@app.route(\"/learn\")", "Open the code lesson", "This route displays the interactive explanation page.", "The explanation is an ordinary HTML template."],
["if __name__ == \"__main__\":", "Check how app.py was started", "This condition is true when you run python app.py directly. It is false when another Python file imports app.py.", "It is a common Python entry-point pattern."],
["create_table()", "Prepare the database", "Create the events table if it does not already exist.", "Existing diary records are not deleted."],
["app.run(debug=True)", "Start the development server", "Run Flask's local development server. debug=True reloads the app when code changes and displays helpful errors.", "Turn debug off before deploying a public website."]
]},
base: {title:"base.html", lines:[
["<!DOCTYPE html>", "Declare HTML5", "Tells the browser that this document uses modern HTML5.", "Every HTML page should begin with a doctype."],
["<html lang=\"en\">", "Start the HTML document", "The lang attribute identifies English as the page language.", "It helps browsers and accessibility tools."],
["<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", "Make the page responsive", "The viewport setting makes the layout use the device width on phones and tablets.", "Responsive design prevents a desktop-sized page on mobile."],
["<link rel=\"stylesheet\" href=\"{{ url_for('static', filename='style.css') }}\">", "Load the CSS file", "Flask's url_for creates the correct URL for static/style.css.", "CSS controls colors, spacing, fonts, and animations."],
["<header class=\"site-header\">", "Create the header", "The header contains the diary title and navigation links.", "The class name lets CSS style this area."],
["<nav>", "Create navigation", "The navigation area contains links to the diary, add form, and lesson page.", "Navigation makes the pages easy to reach."],
["{% block content %}{% endblock %}", "Create a template block", "Jinja child templates place their page-specific content inside this block.", "This avoids repeating the same header and footer in every HTML file."],
["{% with messages = get_flashed_messages() %}", "Get flash messages", "Jinja asks Flask for messages saved by flash().", "The messages usually appear after adding, editing, or deleting an event."],
["{% if messages %}", "Check for messages", "Only display the message area when at least one message exists.", "This is a Jinja conditional."],
["{% for message in messages %}", "Loop through messages", "Each message is displayed in its own flash box.", "Jinja loops use the for and endfor tags."],
["{{ message }}", "Print a value", "Double curly braces display a variable's value in the HTML page.", "Jinja escapes normal text by default."],
["</body></html>", "Finish the page", "These tags close the body and HTML document.", "Every opening structural tag should be properly closed."]
]},
index: {title:"index.html", lines:[
["{% extends \"base.html\" %}", "Reuse the common layout", "This page inherits the header, navigation, footer, and CSS link from base.html.", "Template inheritance reduces repeated HTML."],
["{% block content %}", "Start this page's content", "Everything until endblock is inserted into base.html's content block.", "This is a Jinja template block."],
["{% if events %}", "Check whether events exist", "If the events list contains records, show the event cards.", "An empty list is treated as false."],
["{% for event in events %}", "Repeat for each event", "Jinja creates one card for every event passed by the Flask route.", "The variable event represents one database row."],
["{{ event[\"event_date\"] }}", "Show the event date", "Display the date field from the current event row.", "The square brackets select a named database column."],
["{{ event[\"title\"] }}", "Show the event title", "Display the title of the current diary event.", "Jinja replaces this expression with the saved title."],
["{{ event[\"description\"] or \"No description added.\" }}", "Show notes or fallback text", "If the description is empty, display a helpful default message.", "The or operator selects the first truthy value."],
["{{ url_for('view_event', event_id=event['id']) }}", "Build the View link", "Create a URL for the view_event route and pass the current event ID.", "The ID ensures the correct event opens."],
["<form action=\"{{ url_for('delete_event', event_id=event['id']) }}\" method=\"POST\">", "Create the delete form", "The form submits a POST request to the delete route for this event.", "POST is used because deletion changes database data."],
["onsubmit=\"return confirm('Delete this diary event?');\"", "Ask before deleting", "The browser displays a confirmation dialog. Cancel stops submission; OK continues.", "This small check helps prevent accidental deletion."],
["{% else %}", "Handle an empty diary", "If there are no events, display the empty-state message and Add Event link.", "else provides the alternative branch of an if statement."],
["{% endif %} and {% endfor %}", "Close template logic", "These tags close the conditional and loop started earlier.", "Jinja control blocks must be closed."]
]},
add: {title:"add_event.html", lines:[
["{% extends \"base.html\" %}", "Use the shared layout", "The Add Event page inherits the common header and navigation.", "Only the form needs to be written here."],
["<form method=\"POST\">", "Create the form", "When submitted, the browser sends the form fields to the same /add route using POST.", "The Flask route checks request.method to process it."],
["<input type=\"date\" name=\"event_date\" value=\"{{ today }}\" required>", "Enter the event date", "The browser displays a date picker. name is the key Flask reads; value sets today's date.", "required asks the browser to check that a date is selected."],
["<input type=\"text\" name=\"title\" placeholder=\"Example: Department meeting\" required>", "Enter the title", "A text input captures the short event title. The name title matches request.form['title'].", "The required attribute prevents an empty submission in the browser."],
["<textarea name=\"description\" rows=\"6\">", "Enter event notes", "A textarea allows the user to type multiple lines of description.", "The name attribute connects the field to Flask."],
["<button class=\"button\" type=\"submit\">Save Event</button>", "Submit the form", "Clicking this button sends the form values to Flask.", "The route inserts the new event into SQLite."]
]},
view: {title:"view_event.html", lines:[
["{% extends \"base.html\" %}", "Use the common page layout", "The page inherits the shared header, navigation, and footer.", "This keeps all pages visually consistent."],
["{{ event[\"event_date\"] }}", "Display the date", "The Flask route passes one event row using the variable event.", "This is the date stored in SQLite."],
["{{ event[\"title\"] }}", "Display the title", "Print the selected event's title.", "The event ID in the URL determines which row is selected."],
["{{ event[\"description\"] or \"No description added.\" }}", "Display the description", "Show the saved notes, or a fallback if the field is empty.", "This keeps the page readable when notes are optional."],
["{{ url_for('edit_event', event_id=event['id']) }}", "Link to edit page", "Builds the edit URL for this event and includes its ID.", "The edit page uses that ID to load the existing record."]
]},
edit: {title:"edit_event.html", lines:[
["{% extends \"base.html\" %}", "Use the shared layout", "The edit page inherits base.html.", "This keeps the page design consistent."],
["<form method=\"POST\">", "Submit updated values", "The form sends changes to the edit route using POST.", "The route updates the matching database row."],
["value=\"{{ event['event_date'] }}\"", "Pre-fill the date", "The current event date is placed in the date input so the user can change it.", "This is a key difference between Add and Edit forms."],
["value=\"{{ event['title'] }}\"", "Pre-fill the title", "The saved title appears in the input when the page opens.", "The user edits rather than re-enters all information."],
["{{ event['description'] }}", "Pre-fill the notes", "The existing description appears between the textarea tags.", "Textarea content is written inside its opening and closing tags."],
["<button type=\"submit\">Update Event</button>", "Save the changes", "The browser submits the edited fields. Flask runs an SQL UPDATE statement.", "After updating, the app returns to the diary list."]
]}
};

let currentFile = "app";
let currentLine = 0;

function renderLesson() {
    const lesson = lessons[currentFile];
    document.getElementById("file-title").textContent = lesson.title;
    const display = document.getElementById("code-display");
    display.innerHTML = "";
    lesson.lines.forEach((item, index) => {
        const line = document.createElement("button");
        line.type = "button";
        line.className = "code-line" + (index === currentLine ? " selected" : "");
        line.innerHTML = `<span class="line-no">${index + 1}</span><span class="line-code"></span>`;
        line.querySelector(".line-code").textContent = item[0];
        line.addEventListener("click", () => {
            currentLine = index;
            renderLesson();
        });
        display.appendChild(line);
    });
    showExplanation();
}

function showExplanation() {
    const item = lessons[currentFile].lines[currentLine];
    document.getElementById("line-number").textContent = `LINE ${currentLine + 1}`;
    document.getElementById("explain-heading").textContent = item[1];
    document.getElementById("explain-text").textContent = item[2];
    document.getElementById("explain-tip").textContent = "💡 " + item[3];
    document.getElementById("progress-text").textContent =
        `${currentLine + 1} / ${lessons[currentFile].lines.length}`;
    document.getElementById("previous-line").disabled = currentLine === 0;
    document.getElementById("next-line").disabled =
        currentLine === lessons[currentFile].lines.length - 1;
    const card = document.getElementById("explain-card");
    card.classList.remove("pop-in");
    void card.offsetWidth;
    card.classList.add("pop-in");
}

document.querySelectorAll(".file-choice").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".file-choice").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
        currentFile = button.dataset.file;
        currentLine = 0;
        renderLesson();
    });
});

document.getElementById("previous-line").addEventListener("click", () => {
    if (currentLine > 0) currentLine--;
    renderLesson();
});
document.getElementById("next-line").addEventListener("click", () => {
    if (currentLine < lessons[currentFile].lines.length - 1) currentLine++;
    renderLesson();
});

renderLesson();
});
