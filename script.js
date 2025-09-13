let imageUploade = document.getElementById("image-upload");
let imagePreviewContainer = document.getElementById("image-preview-container");
let uploadedImage = document.querySelector("#uploaded-image");
let colorPalette = document.getElementById("color-palette");

let colorThief = new ColorThief();

imageUploade.addEventListener("change", (event) => {
  let file = event.target.files[0];
  if (file) {
    let reader = new FileReader();
    reader.onload = function (e) {
      uploadedImage.onload = function () {
       colorPalette.innerHTML = "";
        try {
          let colors = colorThief.getPalette(uploadedImage, 8);
          colors.forEach((rgb) => {
            let rgbString = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
            let square = document.createElement("div");
            square.className = "color-square";
            square.style.backgroundColor = rgbString;
            square.textContent = rgbString;

            colorPalette.appendChild(square);
          });
        } catch (error) {
          alert(error);
        }
      };

      uploadedImage.src = e.target.result;
      imagePreviewContainer.style.display = "block";
    };

    reader.readAsDataURL(file);
  }
});
