 // Create and render the superhero table
 
export function renderTable(container, heroes) {
  container.innerHTML = "";

  const table = document.createElement("table");
  table.classList.add("hero-table");

  table.appendChild(createTableHead());
  table.appendChild(createTableBody(heroes));

  container.appendChild(table);
}

function createTableHead() {
  const thead = document.createElement("thead");
  const row = document.createElement("tr");

  const columns = [
    { key: "images.xs", label: "Icon" },
    { key: "name", label: "Name" },
    { key: "fullName", label: "Full Name" },
    { key: "powerstats.intelligence", label: "Intelligence" },
    { key: "powerstats.strength", label: "Strength" },
    { key: "powerstats.speed", label: "Speed" },
    { key: "powerstats.durability", label: "Durability" },
    { key: "powerstats.power", label: "Power" },
    { key: "powerstats.combat", label: "Combat" },
    { key: "race", label: "Race" },
    { key: "gender", label: "Gender" },
    { key: "height.cm", label: "Height" },
    { key: "weight.kg", label: "Weight" },
    { key: "placeOfBirth", label: "Place of Birth" },
    { key: "alignment", label: "Alignment" },
  ];

  columns.forEach((column) => {
    const th = document.createElement("th");
    th.textContent = column.label;
    th.dataset.key = column.key; 
    row.appendChild(th);
  });

  thead.appendChild(row);
  return thead;
}


function createTableBody(heroes) {
  const tbody = document.createElement("tbody");

  heroes.forEach((hero) => {
    const row = document.createElement("tr");

    row.appendChild(createIconCell(hero.images?.xs));
    row.appendChild(createTextCell(hero.name));
    row.appendChild(createTextCell(hero.fullName));
    row.appendChild(createStatCell(hero.powerstats.intelligence));
    row.appendChild(createStatCell(hero.powerstats.strength));
    row.appendChild(createStatCell(hero.powerstats.speed));
    row.appendChild(createStatCell(hero.powerstats.durability));
    row.appendChild(createStatCell(hero.powerstats.power));
    row.appendChild(createStatCell(hero.powerstats.combat));
    row.appendChild(createTextCell(hero.race));
    row.appendChild(createTextCell(hero.gender));
    row.appendChild(createNumberCell(hero.height?.cm, "cm"));
    row.appendChild(createNumberCell(hero.weight?.kg, "kg"));
    row.appendChild(createTextCell(hero.placeOfBirth));
    row.appendChild(createTextCell(hero.alignment));

    tbody.appendChild(row);
  });

  return tbody;
}

function createIconCell(src) {
  const td = document.createElement("td");

  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Hero icon";
    img.loading = "lazy";
    img.classList.add("hero-icon");
    td.appendChild(img);
  }

  return td;
}

function createTextCell(text) {
  const td = document.createElement("td");
  td.textContent = text || "—";
  return td;
}

function createStatCell(value) {
  const td = document.createElement("td");
  td.textContent = value ?? "—";
  return td;
}

function createNumberCell(value, unit) {
  const td = document.createElement("td");
    const isMissing =
    value == null ||
    value === "" ||
    value === "—" ||
    Number.isNaN(value);
     if (isMissing) {
    td.textContent = "—";
    return td;
  }
  td.textContent = `${value} ${unit}`;
  return td;
}
