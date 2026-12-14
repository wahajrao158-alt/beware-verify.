
document.addEventListener("DOMContentLoaded", function () {

  const button = document.getElementById("verifyBtn");
  const profile = document.getElementById("profile");

  profile.style.display = "none";

  button.addEventListener("click", function () {

    profile.innerHTML = `
      <div class="verified">✓ VERIFICATION COMPLETE</div>

      <div class="details">
        <div class="detail">
          <small>NAME</small>
          <strong>Taha Arif</strong>
        </div>

        <div class="detail">
          <small>DOMICILE</small>
          <strong>Narowal</strong>
        </div>

        <div class="detail">
          <small>RESIDENCE</small>
          <strong>Islamabad</strong>
        </div>

        <div class="detail">
          <small>AGE</small>
          <strong>18</strong>
        </div>
      </div>
    `;

    profile.style.display = "block";

    button.innerHTML = "✓ VERIFIED";
    button.disabled = true;

  });

});
