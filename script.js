import {
  fetchSuperheroData,
  getNormalizedHeroes,
} from "./js/fetchData.js";
import { filterHeroesByName } from "./js/search.js";
import { sortHeroes } from "./js/sort.js";
import { paginateHeroes } from "./js/pagination.js";
import { renderTable } from "./js/renderTable.js";

const state = {
  heroes: [],
  searchTerm: "",
  currentPage: 1,
  pageSize: 20,
  sortKey: "name",
  sortDirection: "asc",
};

const init = async () => {
  await fetchSuperheroData();
  state.heroes = getNormalizedHeroes();
  updateView();
  setupEvents();
};

const updateView = () => {
  let data = filterHeroesByName(state.heroes, state.searchTerm);
  data = sortHeroes(data, state.sortKey, state.sortDirection);

  const page = paginateHeroes(
    data,
    state.currentPage,
    state.pageSize
  );

  renderTable(
    document.getElementById("table-container"),
    page.data
  );

  renderPagination(page);
};

const renderPagination = ({ page, totalPages, hasPrev, hasNext }) => {
  const nav = document.getElementById("pagination-controls");
  nav.innerHTML = "";

  if (hasPrev) {
    const prev = document.createElement("button");
    prev.textContent = "Prev";
    prev.onclick = () => {
      state.currentPage--;
      updateView();
    };
    nav.appendChild(prev);
  }

  nav.append(` Page ${page} of ${totalPages} `);

  if (hasNext) {
    const next = document.createElement("button");
    next.textContent = "Next";
    next.onclick = () => {
      state.currentPage++;
      updateView();
    };
    nav.appendChild(next);
  }
};

const setupEvents = () => {
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.searchTerm = e.target.value;
    state.currentPage = 1;
    updateView();
  });

  document.getElementById("page-size").addEventListener("change", (e) => {
    state.pageSize =
      e.target.value === "all" ? Infinity : Number(e.target.value);
    state.currentPage = 1;
    updateView();
  });

  document
    .getElementById("table-container")
    .addEventListener("click", (e) => {
      if (e.target.tagName !== "TH") return;
      const key = e.target.dataset.key;
      if (!key) return;

      state.sortDirection =
        state.sortKey === key && state.sortDirection === "asc"
          ? "desc"
          : "asc";
      state.sortKey = key;
      updateView();
    });
};

init();