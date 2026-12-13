
let thumbnails = document.querySelectorAll(".gallery-item")

let lightbox = document.querySelector(".lightbox")
let lightboxImage = document.getElementById("lightbox-image")

let closeBtn = document.getElementById("close-btn")

thumbnails.forEach((thumbnail)=>{
  thumbnail.addEventListener("click",()=>{
    lightbox.style.display = "flex"
    let imageUrl = thumbnail.src.replace("-thumbnail","")
    lightboxImage.src = imageUrl
  })
})

closeBtn.addEventListener("click", ()=>{
  lightbox.style.display = "none"
})
lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});
