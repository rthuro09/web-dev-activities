const params = new URLSearchParams(window.location.search);
const imageUrl = params.get("image");
const characterName = params.get("name");
const characterId = params.get("id");
const image = document.querySelector("#viewerImage");
const title = document.querySelector("#viewerTitle");
const error = document.querySelector("#viewerError");
const viewerFrame = document.querySelector("#viewerFrame");

title.textContent = characterName || "Character image";
image.alt = characterName ? `${characterName} character image` : "Dragon Ball character";
if (characterId) {
  const qrCode = document.createElement("img");
  qrCode.className = "viewer-qr-code";
  qrCode.alt = `QR code for ${characterName || "character"} (ID ${characterId})`;
  qrCode.loading = "lazy";
  const qrUrl = new URL("https://api.qrserver.com/v1/create-qr-code/");
  qrUrl.searchParams.set("size", "96x96");
  qrUrl.searchParams.set("data", window.location.href);
  qrCode.src = qrUrl.href;
  viewerFrame.append(qrCode);
}

image.addEventListener("error", () => {
  image.classList.add("d-none");
  error.classList.remove("d-none");
});

if (imageUrl) {
  try {
    const parsedUrl = new URL(imageUrl);
    if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
      image.src = parsedUrl.href;
    } else {
      error.classList.remove("d-none");
    }
  } catch {
    error.classList.remove("d-none");
  }
} else {
  error.classList.remove("d-none");
}
