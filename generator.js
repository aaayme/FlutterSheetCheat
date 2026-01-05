function createWidgetSection(title, id) {
    const section = document.createElement('div');
    section.className = 'widget-section';
    section.id = id;

    const h2 = document.createElement('h2');
    h2.textContent = title;

    const table = document.createElement('table');
    const thead = document.createElement('thead');
    thead.innerHTML = `
    <tr>
          <td data-label="Flutter Widget">TextField</td>
          <td data-label="HTML Equivalent">&lt;input&gt;</td>
          <td data-label="Description">User input</td>
          <td data-label="Example">TextField(...)</td>
    </tr>
  `;

    const tbody = document.createElement('tbody');
    table.appendChild(thead);
    table.appendChild(tbody);

    section.appendChild(h2);
    section.appendChild(table);
    document.body.querySelector('main').appendChild(section);
}

function addWidgetRow(sectionId, flutterWidget, htmlEquivalent, description, exampleCode) {
    const section = document.getElementById(sectionId);
    if (!section) {
        console.error(`Section with ID "${sectionId}" not found.`);
        return;
    }

    const tbody = section.querySelector('tbody');
    if (!tbody) {
        console.error(`No table body found in section "${sectionId}".`);
        return;
    }

    const row = document.createElement('tr');

    const tdFlutter = document.createElement('td');
    tdFlutter.innerHTML = flutterWidget;

    const tdHtml = document.createElement('td');
    tdHtml.innerHTML = htmlEquivalent;

    const tdDesc = document.createElement('td');
    tdDesc.textContent = description;

    const tdExample = document.createElement('td');
    const codeBlock = document.createElement('div');
    codeBlock.className = 'code-block';
    codeBlock.textContent = exampleCode;
    tdExample.appendChild(codeBlock);

    row.appendChild(tdFlutter);
    row.appendChild(tdHtml);
    row.appendChild(tdDesc);
    row.appendChild(tdExample);

    tbody.appendChild(row);
}