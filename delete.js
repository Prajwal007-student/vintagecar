const deleteForm = document.querySelector("form");

deleteForm.addEventListener("submit", function(event){

    event.preventDefault();

    let deleteCarName = document
    .getElementById("delete-car")
    .value;

    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    let updatedCars = cars.filter(function(car){

        return car.carName.toLowerCase() !== 
        deleteCarName.toLowerCase();

    });

    localStorage.setItem("cars", JSON.stringify(updatedCars));

    alert("Car Deleted Successfully");

    deleteForm.reset();
});