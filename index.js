import data from "./data.json" with { type: "json" };
let cars = document.getElementById("cars");

function renderCars(carsData = []) {
  cars.innerHTML = "";

  if (carsData.length > 0) {
    carsData.forEach((item, i) => {
      cars.innerHTML += `
      <h4>${i + 1}.${item.model}</h4>
      <img width="400" src="${item.img}"/>
      <h3>Yili: ${item.year}</h3>
      <h2>Narhi: ${item.price}$</h2>
      <button>Batafsil</button>
      <button>Sotib olish</button>
      <hr />
      `;
    });
  } else {
    cars.innerHTML = "<h2>Mashina topilmadi</h2>";
  }
}
renderCars(data);
