
const verifyBtn = document.getElementById("verifyBtn");
const profile = document.getElementById("profile");

verifyBtn.addEventListener("click", function() {

  profile.style.display = "block";

  verifyBtn.innerHTML =
    "✓ VERIFIED (DEMO) <span>↗</span>";

  verifyBtn.disabled = true;

  verifyBtn.style.opacity = "0.75";
  verifyBtn.style.cursor = "default";

});
