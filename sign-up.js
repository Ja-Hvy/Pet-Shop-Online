function openSignUp() {
  document.getElementById("sign-upPopup").style.display = "flex";

  if (!sessionStorage.getItem("previousPage")) {
    sessionStorage.setItem("previousPage", document.referrer || "index.html");
  }
}

function closeSignUp() {
  document.getElementById("sign-upPopup").style.display = "none";

  const prevPage = sessionStorage.getItem("previousPage");
  if (prevPage) {
    window.location.href = prevPage;
    sessionStorage.removeItem("previousPage");
  } else {
    window.location.href = "index.html";
  }
}