const carsContainer = document.querySelector(".cars-container");

let cars = JSON.parse(localStorage.getItem("cars")) || [];



cars.forEach(function(car){

    let card = document.createElement("div");

    card.classList.add("car-card");

    card.innerHTML = `
    
        <img src="${car.carImage}" alt="car">

        <h2>${car.carName}</h2>

        <p>Model : ${car.carModel}</p>

        

        <p>Owner : ${car.ownerName}</p>

    `;

    carsContainer.appendChild(card);

});