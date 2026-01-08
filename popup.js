fetch("data/courses.json")
  .then(response => response.json())
  .then(courses => {
    const select = document.getElementById("popupCourseSelect");

    courses.forEach(course => {
      const option = document.createElement("option");
      option.value = course.name;
      option.textContent = course.name;
      select.appendChild(option);
    });
  });

document.getElementById("popupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Enquiry submitted successfully!");
  this.reset();
});
