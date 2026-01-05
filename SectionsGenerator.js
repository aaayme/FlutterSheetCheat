function generateFromJSON(jsonData) {
    for (const [categoryName, widgets] of Object.entries(jsonData)) {
        const sectionId = categoryName.toLowerCase().replace(/\W+/g, "-");
        createWidgetSection(categoryName, sectionId);
        widgets.forEach(widget => {
            addWidgetRow(
                sectionId,
                widget.flutter,
                widget.html,
                widget.description,
                widget.example
            );
        });
    }
}

// Load JSON from file
fetch('flutter_widgets_extended.json')
    .then(response => response.json())
    .then(data => generateFromJSON(data))
    .catch(err => console.error("Error loading JSON:", err));
