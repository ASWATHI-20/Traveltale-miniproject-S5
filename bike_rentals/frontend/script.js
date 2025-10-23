const bikes = [
  { name: "TVS XL 100", price: 299, img: "https://cdn.pixabay.com/photo/2017/08/10/01/24/scooter-2617232_1280.png" },
  { name: "Honda Navi", price: 350, img: "https://cdn.pixabay.com/photo/2020/05/15/13/55/motorbike-5173771_1280.png" },
  { name: "Suzuki Access 125", price: 400, img: "https://cdn.pixabay.com/photo/2016/09/20/12/19/scooter-1687976_1280.png" },
  { name: "TVS NTORQ", price: 420, img: "https://cdn.pixabay.com/photo/2021/08/05/07/35/motorbike-6523777_1280.png" },
  { name: "TVS Jupiter", price: 450, img: "https://cdn.pixabay.com/photo/2018/08/09/13/45/scooter-3594264_1280.png" },
  { name: "Honda Activa 6G", price: 480, img: "https://cdn.pixabay.com/photo/2017/06/28/14/43/motor-scooter-2453344_1280.png" },
  { name: "Suzuki Burgman", price: 520, img: "https://cdn.pixabay.com/photo/2017/04/09/09/36/motorbike-2219783_1280.png" },
  { name: "Hero Maestro", price: 430, img: "https://cdn.pixabay.com/photo/2018/07/11/07/09/scooter-3526842_1280.png" },
  { name: "Yamaha Ray ZR", price: 470, img: "https://cdn.pixabay.com/photo/2016/11/22/19/11/motorcycle-1850546_1280.png" },
  { name: "Royal Enfield Classic 350", price: 850, img: "https://cdn.pixabay.com/photo/2017/05/11/10/12/royal-enfield-2304485_1280.jpg" },
  { name: "KTM Duke 390", price: 1050, img: "https://cdn.pixabay.com/photo/2020/09/06/19/31/motorcycle-5547141_1280.jpg" },
  { name: "Yamaha R15 V3", price: 990, img: "https://cdn.pixabay.com/photo/2016/03/05/19/10/yamaha-1234086_1280.jpg" },
  { name: "Royal Enfield Meteor 350", price: 890, img: "https://cdn.pixabay.com/photo/2017/05/11/10/12/royal-enfield-2304485_1280.jpg" },
  { name: "Hero Electric Optima", price: 450, img: "https://cdn.pixabay.com/photo/2018/07/12/19/39/scooter-3534077_1280.png" }
];

const container = document.getElementById("bikeContainer");

bikes.forEach(bike => {
  const card = document.createElement("div");
  card.classList.add("bike-card");
  card.innerHTML = `
    <img src="${bike.img}" alt="${bike.name}">
    <div class="bike-info">
      <h3>${bike.name}</h3>
      <p>1 Day (100 km limit)</p>
      <div class="price">Rs. ${bike.price}</div>
      <select>
        <option>Select Pickup Location</option>
        <option>Chennai</option>
        <option>Madurai</option>
        <option>Coimbatore</option>
        <option>Trichy</option>
        <option>Salem</option>
      </select>
      <button>Book</button>
    </div>
  `;
  container.appendChild(card);
});

document.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    const bike = e.target.parentElement.querySelector("h3").textContent;
    alert(`✅ Booking confirmed for ${bike}!`);
  }
});
