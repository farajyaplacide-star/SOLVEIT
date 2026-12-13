// SOLVEIT: accessible navigation, local submissions, search and filtering.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Responsive navigation: close after selection, outside click, or Escape.
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  };
  if (menuToggle && navLinks) {
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", event => {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 680) closeMenu(); });
  }

  const readItems = key => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  };
  const saveItems = (key, items) => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
      return true;
    } catch (error) {
      return false;
    }
  };
  const showMessage = (id, message, isError = false) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = message;
    element.style.color = isError ? "#b42318" : "#087f55";
  };
  const clean = value => String(value || "").trim();

  // Save a community problem in this browser.
  const problemForm = document.getElementById("problemForm");
  if (problemForm) {
    problemForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!problemForm.reportValidity()) return;
      const data = new FormData(problemForm);
      const item = {
        id: Date.now(), type: "problem", title: clean(data.get("title")),
        category: clean(data.get("category")), location: clean(data.get("location")),
        description: clean(data.get("description")),
        author: clean(data.get("author")) || "Community member",
        date: new Date().toLocaleDateString()
      };
      const items = readItems("solveitItems");
      items.unshift(item);
      if (!saveItems("solveitItems", items)) {
        showMessage("problemMessage", "Your browser could not save this entry. Check available storage and try again.", true);
        return;
      }
      problemForm.reset();
      showMessage("problemMessage", "Thank you! Your problem has been saved on this device. Visit Explore Ideas to view it.");
    });
  }

  // Save a proposed solution in this browser.
  const solutionForm = document.getElementById("solutionForm");
  if (solutionForm) {
    solutionForm.addEventListener("submit", event => {
      event.preventDefault();
      if (!solutionForm.reportValidity()) return;
      const data = new FormData(solutionForm);
      const item = {
        id: Date.now(), type: "solution", title: clean(data.get("title")),
        relatedProblem: clean(data.get("relatedProblem")),
        description: clean(data.get("description")),
        author: clean(data.get("author")) || "Community member",
        date: new Date().toLocaleDateString()
      };
      const items = readItems("solveitItems");
      items.unshift(item);
      if (!saveItems("solveitItems", items)) {
        showMessage("solutionMessage", "Your browser could not save this entry. Check available storage and try again.", true);
        return;
      }
      solutionForm.reset();
      showMessage("solutionMessage", "Thank you! Your solution has been saved on this device. Visit Explore Ideas to view it.");
    });
  }

  // Search and filter entries. Text is inserted with textContent, not HTML.
  const ideasList = document.getElementById("ideasList");
  if (ideasList) {
    const search = document.getElementById("ideaSearch");
    const clear = document.getElementById("clearSearch");
    const filterButtons = document.querySelectorAll(".tab-button");
    let activeFilter = "all";

    const renderIdeas = () => {
      const query = clean(search && search.value).toLowerCase();
      const items = readItems("solveitItems").filter(item => {
        const matchesType = activeFilter === "all" || item.type === activeFilter;
        const searchable = [
          item.title, item.category, item.location, item.description,
          item.relatedProblem, item.author
        ].join(" ").toLowerCase();
        return matchesType && searchable.includes(query);
      });
      ideasList.replaceChildren();
      if (!items.length) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = query
          ? "No matching ideas found. Try another search."
          : "No ideas have been submitted on this device yet. Be the first to share one.";
        ideasList.appendChild(empty);
        return;
      }
      items.forEach(item => {
        const card = document.createElement("article");
        card.className = "idea-card";
        const type = document.createElement("div");
        type.className = "idea-type";
        type.textContent = item.type === "problem" ? "Problem" : "Proposed solution";
        const title = document.createElement("h3");
        title.textContent = item.title || "Untitled entry";
        const meta = document.createElement("div");
        meta.className = "idea-meta";
        meta.textContent = [
          item.category, item.location, item.relatedProblem,
          "By " + (item.author || "Community member"), item.date
        ].filter(Boolean).join(" · ");
        const description = document.createElement("p");
        description.textContent = item.description || "";
        card.append(type, title, meta, description);
        ideasList.appendChild(card);
      });
    };

    if (search) search.addEventListener("input", renderIdeas);
    if (clear) clear.addEventListener("click", () => {
      if (search) { search.value = ""; search.focus(); }
      renderIdeas();
    });
    filterButtons.forEach(button => button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderIdeas();
    }));
    filterButtons.forEach(button => button.setAttribute("aria-pressed", String(button.classList.contains("active"))));
    renderIdeas();
  }
});
