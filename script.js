
async function loadRestaurants() {

    const restaurantList = document.getElementById("restaurantList");

    try {

        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Data not found");
        }

        const restaurants = await response.json();

        restaurantList.innerHTML = "";

        restaurants.forEach(function(restaurant) {

            const card = document.createElement("div");

            card.className = "card";

            card.innerHTML = `
                <img src="${restaurant.image}"
                     alt="${restaurant.name}"
                     class="food-image">

                <h3>${restaurant.name}</h3>

                <p><b>Category:</b> ${restaurant.category}</p>

                <p><b>Location:</b> 📍 ${restaurant.location}</p>
            `;

            restaurantList.appendChild(card);

        });

    }

    catch(error) {

        restaurantList.innerHTML =
        "<p class='message'>Sorry! Restaurants could not be loaded.</p>";

        console.log(error);
    }
}
