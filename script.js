// const work = [
//   {
//     id: "1",
//     title: "Clay",
//     img: ["imgs/1a.gif", "imgs/1b.png", "imgs/1c.png", "imgs/1d.png"]
//   },
//   {
//     id: "2",
//     title: "Whitney Museum of American Art",
//     img: ["imgs/2a.png", "imgs/2b.png", "imgs/2c.png", "imgs/2d.gif"]
//   },
//   {
//     id: "3",
//     title: "Handlooms as Heirlooms (BFA Thesis)",
//     img: ["imgs/3a.png", "imgs/3b.png", "imgs/3c.png", "imgs/3d.png", "imgs/3e.png", "imgs/3f.png", "imgs/3g.mp4", "imgs/3h.mp4"]
//   },
//   {
//     id: "4",
//     title: "The Juggernaut",
//     img: ["imgs/4a.jpg", "imgs/4b.JPG", "imgs/4c.JPG", "imgs/4d.JPG", "imgs/4e.gif", "imgs/4f.gif", "imgs/4g.mp4","imgs/4i.JPG", "imgs/4h.JPG"]
//   },
//   {
//     id: "5",
//     title: "Quill Typeface Design + Specimen",
//     img: ["imgs/5a.png", "imgs/5b.png", "imgs/5c.gif"]
//   },
//   {
//     id: "6",
//     title: "A_Guide_To_Morse_Code",
//     img: ["imgs/6a.gif", "imgs/6b.png", "imgs/6c.png", "imgs/6d.png", "imgs/6e.png", "imgs/6f.png", "imgs/6g.png", "imgs/6h.png", "imgs/6i.png", "imgs/6j.png", "imgs/6k.png"]
//   },
//   {
//     id: "7",
//     title: "Poster Work",
//     img: ["imgs/7a.png", "imgs/7b.png", "imgs/7c.png", "imgs/7d.png", "imgs/7e.jpg"]
//   },
//   {
//     id: "8",
//     title: "Printmaking + Artists' Books",
//     img: ["imgs/8a.png", "imgs/8b.png", "imgs/8c.png", "imgs/8d.JPG", "imgs/8d.png", "imgs/8e.mp4", "imgs/8f.png", "imgs/8j.png", "imgs/8k.png"]
//   }
// ];




const work = [
  {
    id: "1",
    title: "Clay",
    img: [
      { src: "imgs/1a.gif" ,
        links: [
          { label: "Visit earthen.clay.com.", url: "https://earthen.clay.com/" }
        ]
      },
      { src: "imgs/1b.png" },
      { src: "imgs/1c.png" },
      { src: "imgs/1d.png" }
    ]
  },
  {
    id: "2",
    title: "Whitney Museum of American Art",
    img: [
      { src: "imgs/2a.png" },
      { src: "imgs/2b.png" },
      { src: "imgs/2c.png" },
      { src: "imgs/2d.gif" }
    ]
  },
  {
    id: "3",
    title: "Handlooms as Heirlooms (BFA Thesis)",
    img: [
      { src: "imgs/3a.png",
      links: [
        { label: "Visit site.", url: "https://marin350.github.io/handlooms_as_heirlooms/" }
            ]
          },
      { src: "imgs/3b.png"},
      { src: "imgs/3c.png"},
      { src: "imgs/3d.png"},
      { src: "imgs/3e.png"},
      { src: "imgs/3f.png"},
      { src: "imgs/3g.mp4"},
    ]
  },
  {
    id: "4",
    title: "The Juggernaut",
    img: [
      { src: "imgs/4a.jpg" },
      { src: "imgs/4b.JPG" },
      { src: "imgs/4c.JPG" },
      { src: "imgs/4d.JPG" },
      { src: "imgs/4e.gif" },
      { src: "imgs/4f.gif" },
      { src: "imgs/4g.mp4" },
      { src: "imgs/4i.JPG" },
      { src: "imgs/4h.JPG" }
    ]
  },
  {
    id: "5",
    title: "Quill Typeface Design + Specimen",
    img: [
      { src: "imgs/5a.png" ,
        description: "Typeface inspired by German woodcut type and a set of playing cards designed as a type specimen.",
      },
      { src: "imgs/5b.png" },
      { src: "imgs/5c.gif" }
    ]
  },
  {
    id: "6",
    title: "A_Guide_To_Morse_Code",
    img: [
      { src: "imgs/6a.gif" ,
        description: "Coptic-bound book about understanding and learning Morse Code.",
      },
      { src: "imgs/6c.png" },
      { src: "imgs/6d.png" },
      { src: "imgs/6e.png" },
      { src: "imgs/6f.png" },
      { src: "imgs/6g.png" },
      { src: "imgs/6h.png" },
      { src: "imgs/6i.png" },
      { src: "imgs/6j.png" },
      { src: "imgs/6k.png" }
    ]
  },
  {
    id: "7",
    title: "Poster Work",
    img: [
      { src: "imgs/7a.png" },
      { src: "imgs/7b.png" },
      { src: "imgs/7c.png" },
      { src: "imgs/7d.png" },
      { src: "imgs/7e.jpg" }
    ]
  },
  {
    id: "8",
    title: "Printmaking + Artists' Books",
    img: [
      { src: "imgs/8a.png",
        description: "Viscosity printing down on an ethching press inspired the works of master printmaker Krishna Reddy"
       },
      { src: "imgs/8b.png" },
      { src: "imgs/8c.png" ,
        description: "Mixed media print using photo lithography and monoprinting, exploring Indian weaving patterns"
      },
      { src: "imgs/8d.JPG" ,
        description: "Collograph and letterpress print"
      },
      { src: "imgs/8d.png" ,
        description: "Viscosity printing down on an ethching press inspired the works of master printmaker Krishna Reddy while also exploring Indian weaving patterns"
      },
      { src: "imgs/8e.mp4" },
      { src: "imgs/8f.png",
        description: "Woodcut print"
       },
      { src: "imgs/8j.png" ,
        description: "Woodcut print"
      },
      { src: "imgs/8k.png",
        description: "Mixed media print using photo lithography and monoprinting, exploring Indian weaving patterns"
       }
    ]
  }
];



// ELEMENTS
const slideCaption = document.querySelector("#slide-caption");
const workItems = document.querySelectorAll(".work-item");
const imageSection = document.querySelector(".image-section");
const projectImage = document.querySelector("#project-image");
const projectVideo = document.querySelector("#project-video");
const workLink = document.querySelector(".work a");


// STATE
let slideTransitionId = 0;
let currentProject = null;
let currentSlide = 0;
let animationIndex = 0;
let animationTimer = null;
let landingAnimationId = 0;


// IMAGE PRELOADING
const imageCache = new Map();

function preloadImage(src) {

    // Don't download the same image twice
    if (imageCache.has(src)) {
        return imageCache.get(src);
    }

    const promise = new Promise((resolve, reject) => {

        const img = new Image();

        img.onload = () => resolve(img);

        img.onerror = () => {
            imageCache.delete(src);
            reject(new Error(`Could not load ${src}`));
        };

        img.src = src;

    });

    imageCache.set(src, promise);

    return promise;
}


// Preload the slides immediately before and after
// the currently displayed slide
function preloadAdjacentSlides() {

    if (!currentProject) return;

    const total = currentProject.img.length;

    const next = (currentSlide + 1) % total;
    const previous = (currentSlide - 1 + total) % total;

    [next, previous].forEach(index => {

        const media = currentProject.img[index];

        // Don't preload videos as images
        if (!media.src.toLowerCase().endsWith(".mp4")) {
            preloadImage(media.src).catch(() => {});
        }

    });
}


// LANDING ANIMATION
// LANDING ANIMATION
const landingImages = [
  "imgs/ani-1.png",
  "imgs/ani-2.png",
  "imgs/ani-3.png"
];

function stopLandingAnimation() {
  // Invalidate any previously scheduled animation callbacks
  landingAnimationId++;

  clearInterval(animationTimer);
  animationTimer = null;
}

function startLandingAnimation() {

  stopLandingAnimation();

  currentProject = null;

  // Clear captions
  slideCaption.innerHTML = "";
  slideCaption.style.display = "none";

  // Stop any playing video
  projectVideo.pause();
  projectVideo.removeAttribute("src");
  projectVideo.load();
  projectVideo.style.display = "none";

  // Reset landing animation
  projectImage.style.display = "block";
  animationIndex = 0;
  projectImage.src = landingImages[animationIndex];

  // Give this animation run its own ID
  const thisAnimationId = landingAnimationId;

  animationTimer = setInterval(() => {

      // Ignore callbacks belonging to an older animation
      if (
          thisAnimationId !== landingAnimationId ||
          currentProject !== null
      ) {
          return;
      }

      animationIndex = (animationIndex + 1) % landingImages.length;
      projectImage.src = landingImages[animationIndex];

  }, 1000);
}


// CLICKING A PROJECT
// CLICKING A PROJECT
workItems.forEach(item => {

  item.addEventListener("click", () => {

      // Invalidate and stop the landing animation immediately
      stopLandingAnimation();

      const projectId = item.dataset.id;
      const selectedProject = work.find(project => project.id === projectId);

      if (!selectedProject) return;

      currentProject = selectedProject;
      currentSlide = 0;

      workItems.forEach(workItem => {
          workItem.classList.remove("active");
      });

      item.classList.add("active");

      showSlide();

  });

});


// DISPLAY IMAGE / VIDEO
// DISPLAY IMAGE / VIDEO

function showSlide() {

  const media = currentProject.img[currentSlide];
  const isVideo = media.src.toLowerCase().endsWith(".mp4");

  const thisTransition = ++slideTransitionId;

  // Clear previous caption
  slideCaption.style.display = "none";
  slideCaption.innerHTML = "";

  // Preload neighboring slides in the background
  preloadAdjacentSlides();

  if (isVideo) {

      projectImage.classList.remove("fade-out");
      projectImage.style.display = "none";

      projectVideo.pause();
      projectVideo.removeAttribute("src");
      projectVideo.load();

      projectVideo.style.opacity = "0";
      projectVideo.style.display = "block";
      projectVideo.src = media.src;
      projectVideo.load();

      projectVideo.oncanplay = () => {

          if (thisTransition !== slideTransitionId) return;

          projectVideo.play().catch(() => {});

          requestAnimationFrame(() => {
              projectVideo.style.opacity = "1";
          });

      };

  } else {

      projectVideo.pause();
      projectVideo.removeAttribute("src");
      projectVideo.oncanplay = null;
      projectVideo.load();
      projectVideo.style.display = "none";

      // Use the cached image instead of downloading again
      preloadImage(media.src).then(() => {

          if (thisTransition !== slideTransitionId) return;

          // Fade out current image
          projectImage.classList.add("fade-out");

          setTimeout(() => {

              if (thisTransition !== slideTransitionId) return;

              projectImage.src = media.src;
              projectImage.style.display = "block";

              requestAnimationFrame(() => {
                  projectImage.classList.remove("fade-out");
              });

          }, 150);

      }).catch(() => {
          console.error("Image failed to load:", media.src);
      });

  }

  // Build new caption
  
slideCaption.classList.remove("visible");
slideCaption.innerHTML = "";
slideCaption.style.display = "none";

if (media.description || media.links?.length) {

    if (media.description) {
        const description = document.createElement("div");
        description.textContent = media.description;
        slideCaption.appendChild(description);
    }

    if (media.links?.length) {

        media.links.forEach(link => {

            const a = document.createElement("a");
            a.textContent = link.label;
            a.href = link.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";

            slideCaption.appendChild(a);

        });

    }

    slideCaption.style.display = "flex";

    requestAnimationFrame(() => {
        slideCaption.classList.add("visible");
    });
}

}


slideCaption.addEventListener("click", (e) => {
  e.stopPropagation();
});

// NEXT SLIDE
function nextSlide() {

    if (!currentProject) return;

    currentSlide++;

    if (currentSlide >= currentProject.img.length) {
        currentSlide = 0;
    }

    showSlide();
}


// PREVIOUS SLIDE
function prevSlide() {

    if (!currentProject) return;

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = currentProject.img.length - 1;
    }

    showSlide();
}


// CUSTOM CURSORS
imageSection.addEventListener("mousemove", (e) => {

  // Normal cursor on landing animation
  if (!currentProject) {
      imageSection.classList.remove("cursor-left", "cursor-right");
      return;
  }

  const bounds = imageSection.getBoundingClientRect();
  const mouseX = e.clientX - bounds.left;

  if (mouseX < bounds.width / 2) {

      imageSection.classList.add("cursor-left");
      imageSection.classList.remove("cursor-right");

  } else {

      imageSection.classList.add("cursor-right");
      imageSection.classList.remove("cursor-left");

  }

});


// RESET CURSOR
imageSection.addEventListener("mouseleave", () => {
  imageSection.classList.remove("cursor-left", "cursor-right");
});


// CLICK LEFT / RIGHT TO NAVIGATE
imageSection.addEventListener("click", (e) => {

    if (!currentProject) return;

    const bounds = imageSection.getBoundingClientRect();
    const mouseX = e.clientX - bounds.left;

    if (mouseX < bounds.width / 2) {
        prevSlide();
    } else {
        nextSlide();
    }

});


// CLICK WORK TO RETURN TO LANDING STATE
if (workLink) {

    workLink.addEventListener("click", (e) => {

        e.preventDefault();

        workItems.forEach(item => {
            item.classList.remove("active");
        });

        startLandingAnimation();

    });

}


// START WEBSITE IN LANDING STATE
startLandingAnimation();
