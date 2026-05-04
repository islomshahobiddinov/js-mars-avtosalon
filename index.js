import data from "./data.json" with { type: "json" };
let cars = document.getElementById("cars");
let inp = document.getElementById("inp");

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

inp.addEventListener("input", (e) => {
  let val = String(e.target.value).toLowerCase();
  let filtered = data.filter(item => {
    let carName = item.model.toLowerCase();
    return carName.startsWith(val); 
  })
  renderCars(filtered)
});

let inp2 = document.getElementById('inp2')
inp2.addEventListener('input', (e) =>{
  console.log(e.target.value);
})

