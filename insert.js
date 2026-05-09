const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    let carName = document.getElementById("car-name").value;

    let carModel = document.getElementById("car-model").value;

    let carColor = document.getElementById("car-color").value;

    let carYear = document.getElementById("car-year").value;

    let ownerName = document.getElementById("owner-name").value;

    let carImage = document.getElementById("car-image").value;

    let carData = {

        carName,
        carModel,
        carColor,
        carYear,
        ownerName,
        carImage

    };

    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    cars.push(carData);

    localStorage.setItem("cars", JSON.stringify(cars));

    alert("Car Inserted Successfully");

    window.location.href = "dashboard.html";

});