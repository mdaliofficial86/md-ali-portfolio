function showMessage() {
    alert("Thank you for visiting Ali's website 🚀");
}
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_y6nu5n3",
        "template_rurtic7",
        this
    )
    .then(function() {
        document.getElementById("status").innerHTML = "Message Sent Successfully ✅";
        document.getElementById("contact-form").reset();
    }, function(error) {
        document.getElementById("status").innerHTML = "Failed to Send ❌";
        console.log(error);
    });
});
const faders = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.8;

  faders.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    }
  });
});