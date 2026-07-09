// Sample inventory data.
// To add a real vehicle photo, drop a file at assets/cars/<image> and set the "image" field —
// listings automatically fall back to a placeholder icon if the file is missing.
const SURERIDE_INVENTORY = [
  { id: 1, year: 2021, make: 'Toyota', model: 'Camry', trim: 'SE', price: 24995, mileage: 32400, transmission: 'Automatic', drivetrain: 'FWD', bodyStyle: 'Sedan', engine: '2.5L 4-Cyl', vin: 'SR-TC21-0042', image: 'assets/cars/camry.jpg' },
  { id: 2, year: 2019, make: 'Honda', model: 'Civic', trim: 'LX', price: 18495, mileage: 45200, transmission: 'Automatic', drivetrain: 'FWD', bodyStyle: 'Sedan', engine: '2.0L 4-Cyl', vin: 'SR-HC19-0117', image: 'assets/cars/civic.jpg' },
  { id: 3, year: 2022, make: 'Ford', model: 'F-150', trim: 'XLT', price: 38900, mileage: 21150, transmission: 'Automatic', drivetrain: '4WD', bodyStyle: 'Truck', engine: '3.5L V6 EcoBoost', vin: 'SR-FF22-0208', image: 'assets/cars/f150.jpg' },
  { id: 4, year: 2020, make: 'Mazda', model: 'CX-5', trim: 'GS', price: 27750, mileage: 38600, transmission: 'Automatic', drivetrain: 'AWD', bodyStyle: 'SUV', engine: '2.5L 4-Cyl', vin: 'SR-MC20-0331', image: 'assets/cars/cx5.jpg' },
  { id: 5, year: 2018, make: 'Chevrolet', model: 'Equinox', trim: 'LT', price: 19995, mileage: 61300, transmission: 'Automatic', drivetrain: 'FWD', bodyStyle: 'SUV', engine: '1.5L Turbo', vin: 'SR-CE18-0459', image: 'assets/cars/equinox.jpg' },
  { id: 6, year: 2023, make: 'Hyundai', model: 'Elantra', trim: 'SEL', price: 22495, mileage: 12800, transmission: 'Automatic', drivetrain: 'FWD', bodyStyle: 'Sedan', engine: '2.0L 4-Cyl', vin: 'SR-HE23-0512', image: 'assets/cars/elantra.jpg' },
  { id: 7, year: 2017, make: 'Subaru', model: 'Outback', trim: 'Premium', price: 21900, mileage: 72400, transmission: 'Automatic', drivetrain: 'AWD', bodyStyle: 'Wagon', engine: '2.5L 4-Cyl Boxer', vin: 'SR-SO17-0603', image: 'assets/cars/outback.jpg' },
  { id: 8, year: 2021, make: 'Nissan', model: 'Rogue', trim: 'SV', price: 25995, mileage: 29700, transmission: 'CVT', drivetrain: 'AWD', bodyStyle: 'SUV', engine: '2.5L 4-Cyl', vin: 'SR-NR21-0674', image: 'assets/cars/rogue.jpg' },
  { id: 9, year: 2016, make: 'BMW', model: '3 Series', trim: '328i', price: 17495, mileage: 84200, transmission: 'Automatic', drivetrain: 'RWD', bodyStyle: 'Sedan', engine: '2.0L Turbo I4', vin: 'SR-B316-0740', image: 'assets/cars/bmw3.jpg' },
  { id: 10, year: 2022, make: 'Kia', model: 'Sportage', trim: 'LX', price: 26995, mileage: 18900, transmission: 'Automatic', drivetrain: 'AWD', bodyStyle: 'SUV', engine: '2.5L 4-Cyl', vin: 'SR-KS22-0815', image: 'assets/cars/sportage.jpg' },
  { id: 11, year: 2019, make: 'Volkswagen', model: 'Jetta', trim: 'S', price: 16995, mileage: 51600, transmission: 'Automatic', drivetrain: 'FWD', bodyStyle: 'Sedan', engine: '1.4L Turbo', vin: 'SR-VJ19-0902', image: 'assets/cars/jetta.jpg' },
  { id: 12, year: 2020, make: 'Jeep', model: 'Grand Cherokee', trim: 'Laredo', price: 29995, mileage: 34100, transmission: 'Automatic', drivetrain: '4WD', bodyStyle: 'SUV', engine: '3.6L V6', vin: 'SR-JG20-0988', image: 'assets/cars/cherokee.jpg' },
];
