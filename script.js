const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let img = new Image();

upload.addEventListener("change", function(e) {
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function(event) {
    img.onload = function() {
      canvas.width = 512;
      canvas.height = 512;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Resize biar pas ke canvas
      ctx.drawImage(img, 0, 0, 512, 512);
    }
    img.src = event.target.result;
  }

  reader.readAsDataURL(file);
});

function downloadSticker() {
  const link = document.createElement("a");
  link.download = "sticker.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}