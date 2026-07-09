// Shop page: renders inventory, handles sort + filter, and the vehicle-details modal.
document.addEventListener('DOMContentLoaded', function () {
  var grid = document.getElementById('carGrid');
  var emptyState = document.getElementById('emptyState');
  var resultsCount = document.getElementById('resultsCount');
  var makeFilter = document.getElementById('filterMake');
  var yearFilter = document.getElementById('filterYear');
  var sortSelect = document.getElementById('sortBy');
  var resetLink = document.getElementById('resetFilters');
  var modalRoot = document.getElementById('modalRoot');

  if (!grid) return;

  var CAR_ICON_SRC = 'assets/icon-car-check.svg';

  function populateFilterOptions() {
    var makes = Array.from(new Set(SURERIDE_INVENTORY.map(function (c) { return c.make; }))).sort();
    makes.forEach(function (make) {
      var opt = document.createElement('option');
      opt.value = make;
      opt.textContent = make;
      makeFilter.appendChild(opt);
    });

    var years = Array.from(new Set(SURERIDE_INVENTORY.map(function (c) { return c.year; }))).sort(function (a, b) { return b - a; });
    years.forEach(function (year) {
      var opt = document.createElement('option');
      opt.value = year;
      opt.textContent = year;
      yearFilter.appendChild(opt);
    });
  }

  function formatPrice(n) {
    return '$' + n.toLocaleString('en-US');
  }

  function formatMiles(n) {
    return n.toLocaleString('en-US') + ' mi';
  }

  function getFilteredSorted() {
    var make = makeFilter.value;
    var year = yearFilter.value;
    var sort = sortSelect.value;

    var list = SURERIDE_INVENTORY.filter(function (car) {
      if (make !== 'all' && car.make !== make) return false;
      if (year !== 'all' && String(car.year) !== year) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc': list.sort(function (a, b) { return a.price - b.price; }); break;
      case 'price-desc': list.sort(function (a, b) { return b.price - a.price; }); break;
      case 'year-desc': list.sort(function (a, b) { return b.year - a.year; }); break;
      case 'year-asc': list.sort(function (a, b) { return a.year - b.year; }); break;
      case 'make-asc': list.sort(function (a, b) { return a.make.localeCompare(b.make); }); break;
      case 'mileage-asc': list.sort(function (a, b) { return a.mileage - b.mileage; }); break;
      default: break;
    }

    return list;
  }

  function cardTemplate(car) {
    return (
      '<article class="car-card" data-id="' + car.id + '">' +
        '<div class="car-thumb">' +
          '<span class="badge-year">' + car.year + '</span>' +
          '<img src="' + car.image + '" alt="' + car.year + ' ' + car.make + ' ' + car.model + '" ' +
            'onerror="this.onerror=null;this.src=\'' + CAR_ICON_SRC + '\';this.style.opacity=0.35;">' +
        '</div>' +
        '<div class="car-body">' +
          '<h3 class="car-title">' + car.year + ' ' + car.make + ' ' + car.model + '</h3>' +
          '<div class="car-trim">' + car.trim + ' &middot; ' + car.bodyStyle + '</div>' +
          '<div class="car-price">' + formatPrice(car.price) + '</div>' +
          '<div class="car-specs">' +
            '<span>' + formatMiles(car.mileage) + '</span>' +
            '<span>' + car.transmission + '</span>' +
            '<span>' + car.drivetrain + '</span>' +
          '</div>' +
          '<div class="car-actions">' +
            '<button class="btn btn-outline btn-sm view-details" data-id="' + car.id + '">View Details</button>' +
            '<a class="btn btn-primary btn-sm" href="mailto:sales@sureride.ca?subject=' +
              encodeURIComponent('Inquiry: ' + car.year + ' ' + car.make + ' ' + car.model) + '">Inquire</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function render() {
    var list = getFilteredSorted();
    grid.innerHTML = list.map(cardTemplate).join('');
    resultsCount.innerHTML = 'Showing <strong>' + list.length + '</strong> of ' + SURERIDE_INVENTORY.length + ' vehicles';
    emptyState.classList.toggle('hidden', list.length !== 0);
    grid.classList.toggle('hidden', list.length === 0);
  }

  function openModal(car) {
    var rows = [
      ['Price', formatPrice(car.price)],
      ['Year', car.year],
      ['Make', car.make],
      ['Model', car.model],
      ['Trim', car.trim],
      ['Body Style', car.bodyStyle],
      ['Mileage', formatMiles(car.mileage)],
      ['Engine', car.engine],
      ['Transmission', car.transmission],
      ['Drivetrain', car.drivetrain],
      ['Stock #', car.vin],
    ];

    modalRoot.innerHTML =
      '<div class="modal-overlay" id="modalOverlay">' +
        '<div class="modal-box">' +
          '<button class="modal-close" id="modalClose" aria-label="Close">&times;</button>' +
          '<span class="eyebrow">Vehicle Details</span>' +
          '<h3>' + car.year + ' ' + car.make + ' ' + car.model + '</h3>' +
          '<table class="spec-table">' +
            rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>'; }).join('') +
          '</table>' +
          '<div class="car-actions">' +
            '<a class="btn btn-primary btn-block" href="mailto:sales@sureride.ca?subject=' +
              encodeURIComponent('Inquiry: ' + car.year + ' ' + car.make + ' ' + car.model) +
              '">Contact Us About This Vehicle</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', function (e) {
      if (e.target.id === 'modalOverlay') closeModal();
    });
  }

  function closeModal() {
    modalRoot.innerHTML = '';
  }

  grid.addEventListener('click', function (e) {
    var btn = e.target.closest('.view-details');
    if (!btn) return;
    var car = SURERIDE_INVENTORY.find(function (c) { return c.id === Number(btn.dataset.id); });
    if (car) openModal(car);
  });

  [makeFilter, yearFilter, sortSelect].forEach(function (el) {
    el.addEventListener('change', render);
  });

  resetLink.addEventListener('click', function () {
    makeFilter.value = 'all';
    yearFilter.value = 'all';
    sortSelect.value = 'featured';
    render();
  });

  populateFilterOptions();
  render();
});
