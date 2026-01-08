fetch("data/home.json")
  .then(response => response.json())
  .then(data => {

    // Hero Section
    document.getElementById("heroTitle").textContent = data.hero.title;
    document.getElementById("heroSubtitle").textContent = data.hero.subtitle;
    document.getElementById("heroButton").textContent = data.hero.buttonText;

    // Features Section
    const featuresContainer = document.getElementById("featuresContainer");

    data.features.forEach(feature => {
      const col = document.createElement("div");
      col.className = "col-md-4 mb-4";

      col.innerHTML = `
        <div class="card p-4 text-center">
          <h5 class="text-success">${feature.title}</h5>
          <p>${feature.description}</p>
        </div>
      `;

      featuresContainer.appendChild(col);
    });

  })
  .catch(error => console.error("Error loading JSON:", error));
