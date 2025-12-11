// General Elements:
//=================

let priceInputs = document.querySelectorAll(".price input");
let rangeInputs = document.querySelectorAll(".ranges input");
let maincontainer = document.querySelector("main");
let slider = document.querySelector(".slider");

// Create the Note:
//=================

let noteContainer = document.createElement("div");

noteContainer.className = "note";

let para1 = document.createElement("p");
para1.innerHTML = "Note:";

let para2 = document.createElement("p");
para2.innerHTML = "Maximum Price is ";

let para2Pr = document.createElement("span");
para2Pr.innerHTML = `${rangeInputs[1].max} $`;
para2.appendChild(para2Pr);

let para3 = document.createElement("p");
para3.innerHTML =
  "Enter The Price and Leave The Field To store it and Get The Effect on The Silder Bar";

noteContainer.appendChild(para1);
noteContainer.appendChild(para3);
noteContainer.appendChild(para2);

maincontainer.appendChild(noteContainer);

//--------------------------------------------------

// Change The Price Value With The Slider:
//========================================

// Check if minPrice and MaxPrice have Values at the sessionStorage:-
if (window.sessionStorage.getItem("minPrice")) {
  rangeInputs[0].value = window.sessionStorage.getItem("minPrice");
  priceInputs[0].value = rangeInputs[0].value;
  slider.style.left = `${(rangeInputs[0].value / rangeInputs[0].max) * 100}%`;
} else {
  priceInputs[0].value = rangeInputs[0].value;
  slider.style.left = `${(rangeInputs[0].value / rangeInputs[0].max) * 100}%`;
}

if (window.sessionStorage.getItem("maxPrice")) {
  rangeInputs[1].value = window.sessionStorage.getItem("maxPrice");
  priceInputs[1].value = rangeInputs[1].value;
  slider.style.right = `${
    100 - (rangeInputs[1].value / rangeInputs[1].max) * 100
  }%`;
} else {
  priceInputs[1].value = rangeInputs[1].value;
  slider.style.right = `${
    100 - (rangeInputs[1].value / rangeInputs[1].max) * 100
  }%`;
}

// Set The Gap Price:-
let priceGap = 1000;

rangeInputs.forEach(function (ele) {
  ele.addEventListener("input", function (e) {
    if (
      parseInt(rangeInputs[1].value) - parseInt(rangeInputs[0].value) <
      priceGap
    ) {
      if (e.target.className === "minRange") {
        rangeInputs[0].value = parseInt(rangeInputs[1].value) - priceGap;
        window.sessionStorage.setItem("minPrice", rangeInputs[0].value);
      } else {
        window.sessionStorage.setItem("maxPrice", rangeInputs[1].value);
        rangeInputs[1].value = parseInt(rangeInputs[0].value) + priceGap;
      }
    }
    window.sessionStorage.setItem("minPrice", rangeInputs[0].value);
    window.sessionStorage.setItem("maxPrice", rangeInputs[1].value);

    priceInputs[0].value = window.sessionStorage.getItem("minPrice");
    priceInputs[1].value = window.sessionStorage.getItem("maxPrice");

    slider.style.right = `${
      100 -
      (window.sessionStorage.getItem("maxPrice") / rangeInputs[1].max) * 100
    }%`;

    slider.style.left = `${
      (window.sessionStorage.getItem("minPrice") / rangeInputs[0].max) * 100
    }%`;
  });
});

// Change The Price Value manually:
//=================================

console.log(rangeInputs[0].min);

priceInputs.forEach(function (ele) {
  ele.addEventListener("change", function (e) {
    if (e.target.className === "minPrice") {
      if (parseInt(e.target.value) < parseInt(rangeInputs[0].min)) {
        e.target.value = rangeInputs[0].min;
      }

      if (
        parseInt(rangeInputs[1].value) - parseInt(e.target.value) <
        priceGap
      ) {
        e.target.value = parseInt(rangeInputs[1].value) - priceGap;
      }

      rangeInputs[0].value = e.target.value;
      window.sessionStorage.setItem("minPrice", rangeInputs[0].value);
      slider.style.left = `${
        (rangeInputs[0].value / rangeInputs[0].max) * 100
      }%`;
    }

    if (e.target.className === "maxPrice") {
      if (parseInt(e.target.value) > parseInt(rangeInputs[1].max)) {
        e.target.value = rangeInputs[1].max;
      }

      if (
        parseInt(e.target.value) - parseInt(rangeInputs[0].value) <
        priceGap
      ) {
        e.target.value = parseInt(rangeInputs[0].value) + priceGap;
      }

      rangeInputs[1].value = e.target.value;
      window.sessionStorage.setItem("maxPrice", rangeInputs[1].value);
      slider.style.right = `${
        100 - (rangeInputs[1].value / rangeInputs[1].max) * 100
      }%`;
    }
  });
});

// Control The Appearance of the Note:
//====================================

let MinInitialValue = rangeInputs[0].value;
let MaxInitialValue = rangeInputs[1].value;

priceInputs.forEach(function (e) {
  e.addEventListener("focus", function () {
    noteContainer.style.opacity = 1;
    e.value = "";
  });

  e.addEventListener("blur", function () {
    noteContainer.style.opacity = 0;

    if (e.value === "") {
      if (e.className === "maxPrice" && priceInputs[0].value !== "") {
        priceInputs[1].value = MaxInitialValue;
      } else if (e.className === "minPrice" && priceInputs[1].value !== "") {
        priceInputs[0].value = MinInitialValue;
      } else {
        priceInputs[0].value = MinInitialValue;
        priceInputs[1].value = MaxInitialValue;
      }
    }
  });
});
