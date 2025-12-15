/* =======================
   THREE.JS SHIRT SCENE
======================= */
const canvas = document.getElementById("scene");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Lights
const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(5, 5, 5);
scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff, 1));

// Shirt Texture
const loader = new THREE.TextureLoader();
loader.load("images/shirt1.png", (texture) => {

  const geometry = new THREE.PlaneGeometry(2.5, 3.2);
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    transparent: true,
    roughness: 0.4,
    metalness: 0.1
  });

  const shirt = new THREE.Mesh(geometry, material);
  scene.add(shirt);

  function animate() {
    requestAnimationFrame(animate);
    shirt.rotation.y += 0.004;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 0.6;
    const y = (e.clientY / window.innerHeight - 0.5) * 0.6;
    shirt.rotation.y = x;
    shirt.rotation.x = -y;
  });
});

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* =======================
   CHECKOUT MODAL LOGIC
======================= */
const modal = document.getElementById("checkoutModal");
const modalImg = document.getElementById("checkoutImg");
const modalTitle = document.getElementById("checkoutTitle");
const closeBtn = document.querySelector(".close-modal");

// OPEN MODAL WHEN BUY CLICKED
document.querySelectorAll(".product-card").forEach(card => {
  const buyBtn = card.querySelector(".buy-btn");

  buyBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // VERY IMPORTANT

    modalImg.src = card.querySelector("img").src;
    modalTitle.textContent = card.querySelector("h3").textContent;

    modal.classList.add("active");
  });
});

// CLOSE MODAL
closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});

// CLOSE ON BACKGROUND CLICK
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
// WHATSAPP ORDER
const confirmBtn = document.getElementById("confirmOrder");

confirmBtn.addEventListener("click", () => {
  const name = document.querySelector('.checkout-info input[placeholder="Your name"]').value;
  const phone = document.querySelector('.checkout-info input[placeholder="Phone number"]').value;
  const city = document.querySelector('.checkout-info input[placeholder="City"]').value;
  const address = document.querySelector('.checkout-info input[placeholder="Address"]').value;
  const product = modalTitle.textContent;

  if (!name || !phone || !city || !address) {
    alert("Please fill all fields");
    return;
  }

  const message =
    `🛸 SPACELIGHTS ORDER\n\n` +
    `👕 Product: ${product}\n` +
    `👤 Name: ${name}\n` +
    `📞 Phone: ${phone}\n` +
    `🏙 City: ${city}\n` +
    `📍 Address: ${address}\n` +
    `💰 Price: 142 DT`;

  const whatsappURL =
    `https://wa.me/21621463727?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

const texts = [
  "CONNECTING...",
  "SIGNAL FOUND",
  "ORIGIN: UNKNOWN",
  "LIFESTYLE FROM ANOTHER WORLD"
];

const signalText = document.getElementById("signalText");
const intro = document.getElementById("alienIntro");

let index = 0;

function nextText() {
  if (index < texts.length) {
    signalText.textContent = texts[index];
    index++;
    setTimeout(nextText, 1200);
  } else {
    intro.style.opacity = "0";
    setTimeout(() => intro.remove(), 1200);
  }
}

nextText();
const checkoutModal = document.getElementById("checkoutModal");
const checkoutImg = document.getElementById("checkoutImg");
const checkoutTitle = document.getElementById("checkoutTitle");
const closeCheckout = document.querySelector(".close-modal");

document.querySelectorAll(".buy-btn").forEach(button => {
  button.addEventListener("click", (e) => {
    e.stopPropagation();

    const card = button.closest(".product-card");
    checkoutImg.src = card.querySelector("img").src;
    checkoutTitle.textContent = card.querySelector("h3").textContent;

    checkoutModal.classList.add("active");
  });
});

closeCheckout.addEventListener("click", () => {
  checkoutModal.classList.remove("active");
});

// CLOSE WHEN CLICK OUTSIDE
checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.classList.remove("active");
  }
});
