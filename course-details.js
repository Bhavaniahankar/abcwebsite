// Get course id from URL
const params = new URLSearchParams(window.location.search);
const courseId = params.get("id");

// Fetch course data
fetch("data/courses.json")
  .then(response => response.json())
  .then(courses => {

    const course = courses.find(c => c.id === courseId);

    if (!course) {
      document.body.innerHTML = "<h2 class='text-center mt-5'>Course Not Found</h2>";
      return;
    }

    document.getElementById("courseName").textContent = course.name;
    document.getElementById("courseOverview").textContent = course.overview;
    document.getElementById("courseDuration").textContent = course.duration;
    document.getElementById("courseFees").textContent = course.fees;

    fillList("advantagesList", course.advantages);
    fillList("benefitsList", course.benefits);
    fillList("curriculumList", course.curriculum);
  })
  .catch(error => console.error("Error loading course details:", error));

function fillList(elementId, items) {
  const ul = document.getElementById(elementId);
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}
