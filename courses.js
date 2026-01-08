fetch("data/courses.json")
  .then(response => response.json())
  .then(courses => {

    const container = document.getElementById("coursesContainer");

    courses.forEach(course => {
      const col = document.createElement("div");
      col.className = "col-md-4 mb-4";

      col.innerHTML = `
        <div class="card h-100 p-3">
          <h5 class="text-success">${course.name}</h5>
          <p>${course.shortDesc}</p>
          <p><strong>Duration:</strong> ${course.duration}</p>
          <p><strong>Fees:</strong> ${course.fees}</p>
          <a href="course-details.html?id=${course.id}" class="btn btn-success mt-auto">
            View Details
          </a>
        </div>
      `;

      container.appendChild(col);
    });

  })
  .catch(error => console.error("Error loading courses:", error));
