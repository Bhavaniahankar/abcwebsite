fetch("data/about.json")
  .then(response => response.json())
  .then(data => {

    document.getElementById("aboutHeading").textContent = data.heading;
    document.getElementById("aboutDescription").textContent = data.description;

    document.getElementById("missionTitle").textContent = data.mission.title;
    document.getElementById("missionContent").textContent = data.mission.content;

    document.getElementById("visionTitle").textContent = data.vision.title;
    document.getElementById("visionContent").textContent = data.vision.content;

    const highlightsList = document.getElementById("highlightsList");

    data.highlights.forEach(item => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.textContent = item;
      highlightsList.appendChild(li);
    });

  })
  .catch(error => console.error("Error loading About JSON:", error));
