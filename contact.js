let allCourses = [];

fetch("data/courses.json")
  .then(res => res.json())
  .then(data => {
    allCourses = data;
    const select = document.getElementById("courseSelect");

    data.forEach(course => {
      const option = document.createElement("option");
      option.value = course.id;
      option.textContent = course.name;
      select.appendChild(option);
    });
  });

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const courseId = document.getElementById("courseSelect").value;

  const selectedCourse = allCourses.find(c => c.id === courseId);

  const templateParams = {
    name: name,
    email: email,
    course: selectedCourse.name,
    duration: selectedCourse.duration,
    fees: selectedCourse.fees,
    curriculum: selectedCourse.curriculum.join(", ")
  };

  emailjs.send(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    templateParams
  ).then(() => {
    alert("Thank you! Course details sent to your email.");
    this.reset();
  }).catch(error => {
    console.error("Email error:", error);
    alert("Something went wrong. Try again.");
  });
});
