// Home page: renders a handful of featured vehicles pulled from the shared inventory data.
document.addEventListener('DOMContentLoaded', function () {
  var grid = document.getElementById('featuredGrid');
  if (!grid || typeof SURERIDE_INVENTORY === 'undefined') return;

  var featured = SURERIDE_INVENTORY.slice(0, 3);

  grid.innerHTML = featured.map(function (car) {
    return (
      '<article class="car-card">' +
        '<div class="car-thumb">' +
          '<span class="badge-year">' + car.year + '</span>' +
          '<img src="' + car.image + '" alt="' + car.year + ' ' + car.make + ' ' + car.model + '" ' +
            'onerror="this.onerror=null;this.src=\'assets/icon-car-check.svg\';this.style.opacity=0.35;">' +
        '</div>' +
        '<div class="car-body">' +
          '<h3 class="car-title">' + car.year + ' ' + car.make + ' ' + car.model + '</h3>' +
          '<div class="car-trim">' + car.trim + ' &middot; ' + car.bodyStyle + '</div>' +
          '<div class="car-price">$' + car.price.toLocaleString('en-US') + '</div>' +
          '<div class="car-specs">' +
            '<span>' + car.mileage.toLocaleString('en-US') + ' mi</span>' +
            '<span>' + car.transmission + '</span>' +
            '<span>' + car.drivetrain + '</span>' +
          '</div>' +
          '<div class="car-actions">' +
            '<a class="btn btn-outline btn-sm btn-block" href="shop.html">View Inventory</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');
});
