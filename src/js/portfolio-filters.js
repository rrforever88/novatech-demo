/**
 * Portfolio Filters Module
 * Handles project filtering by category
 */

const SELECTORS = {
  filterBtn: '.filter-btn',
  projectCard: '.project-card',
};

const CLASSES = {
  active: 'filter-btn--active',
  hidden: 'is-hidden',
};

/**
 * Shows or hides project cards by toggling the `is-hidden` CSS class based on
 * each card's `data-category` attribute. Keeps filtering purely in the DOM so
 * no state array is needed and cards remain in the tab order when visible.
 *
 * @param {string} category - The category value to match against each card's
 *   `data-category` attribute. Pass `'all'` to make every card visible.
 * @returns {void}
 * @example
 * filterProjects('all');         // shows all project cards
 * filterProjects('web-design');  // shows only cards with data-category="web-design"
 */
function filterProjects(category) {
  const projects = document.querySelectorAll(SELECTORS.projectCard);

  projects.forEach((project) => {
    const projectCategory = project.dataset.category;

    if (category === 'all' || projectCategory === category) {
      project.classList.remove(CLASSES.hidden);
    } else {
      project.classList.add(CLASSES.hidden);
    }
  });
}

/**
 * Update active button state
 * @param {HTMLElement} activeBtn - Button to mark as active
 */
function updateActiveButton(activeBtn) {
  const buttons = document.querySelectorAll(SELECTORS.filterBtn);

  buttons.forEach((btn) => {
    btn.classList.remove(CLASSES.active);
    btn.setAttribute('aria-pressed', 'false');
  });

  activeBtn.classList.add(CLASSES.active);
  activeBtn.setAttribute('aria-pressed', 'true');
}

/**
 * Handle filter button click
 * @param {Event} event - Click event
 */
function handleFilterClick(event) {
  const button = event.target;

  if (!button.classList.contains('filter-btn')) {
    return;
  }

  const category = button.dataset.filter;

  updateActiveButton(button);
  filterProjects(category);
}

/**
 * Initialize portfolio filters
 */
export function initPortfolioFilters() {
  const filtersContainer = document.querySelector('.portfolio__filters');

  if (!filtersContainer) {
    return;
  }

  filtersContainer.addEventListener('click', handleFilterClick);
}

// Auto-initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioFilters);
} else {
  initPortfolioFilters();
}
