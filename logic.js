async function get_countries() {
  const response = await fetch(
    "https://v6.exchangerate-api.com/v6/562a4f853f192ca07c583d4a/latest/INR",
  );
  const data = await response.json();
  for (let i in data.conversion_rates) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    document.querySelectorAll(".country-dropdown").forEach((element) => {
      element.append(option.cloneNode(true));
    });
  }
}
get_countries();

function get_country_flag(type) {
  let conversion_type;
  document
    .querySelector(`#${type} .country-dropdown`)
    .addEventListener("change", function (e) {
      conversion_type = e.target.value;
      if (conversion_type === "EUR") {
        document
          .querySelector(`#${type} img`)
          .setAttribute(
            "src",
            `https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Flag_of_Europe.svg/960px-Flag_of_Europe.svg.png`,
          );
      } else {
        document
          .querySelector(`#${type} img`)
          .setAttribute(
            "src",
            `https://flagsapi.com/${conversion_type.slice(0, 2)}/flat/64.png`,
          );
      }
    });
}

get_country_flag("from");
get_country_flag("to");

document
  .getElementById("form")
  .addEventListener("submit", async function (event) {
    event.preventDefault();
    const from_value = document.querySelector("#from select").value;
    const to_value = document.querySelector("#to select").value;
    const amount = document.querySelector("#input-amount input").value;
    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/562a4f853f192ca07c583d4a/latest/${from_value}`,
    );
    const data = await response.json();
    const exchange_amount = amount * data.conversion_rates[to_value];
    document.getElementById("converted-amount").innerText =
      `${amount} ${from_value} ≈ ${exchange_amount} ${to_value}`;
  });
