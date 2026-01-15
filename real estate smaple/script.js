const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const closeMenu = document.getElementById("closeMenu");

menuBtn.addEventListener("click", () => {
  navLinks.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  navLinks.classList.remove("active");
});

/* Close menu when clicking a link (optional but recommended) */
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});



// SLIDER
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 4000);



// SEARCH
const searchInput = document.getElementById("searchInput");
const propertyCards = document.querySelectorAll(".property-card");

searchInput.addEventListener("keyup", () => {
  const searchValue = searchInput.value.toLowerCase().trim();

  propertyCards.forEach(card => {
    const location = card.getAttribute("data-location");

    if (location.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});




// ENQUIRY FORM
const enquiryForm = document.getElementById("enquiryForm");
const successMsg = document.getElementById("successMsg");

enquiryForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // reset form
  enquiryForm.reset();

  // show success message
  successMsg.style.display = "block";

  // hide message after 4 seconds (optional)
  setTimeout(() => {
    successMsg.style.display = "none";
  }, 4000);
});

