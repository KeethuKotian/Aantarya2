const canvas = document.getElementById("binaryCanvas");
const ctx = canvas.getContext("2d");
const passInput = document.getElementById("pass");
const toggleBtn = document.getElementById("togglePass");
const eyeIcon = document.getElementById("eyeIcon");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Binary Rain Logic
let fontSize = 16;
let columns = canvas.width / fontSize;
let drops = Array(Math.floor(columns)).fill(1);

function drawBinary() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#37ff00";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = Math.floor(Math.random() * 2);
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
      drops[i] = 0;
    drops[i]++;
  }
}
setInterval(drawBinary, 35);

// Mouse Interaction
document.addEventListener("mousemove", (e) => {
  document.documentElement.style.setProperty("--x", e.clientX + "px");
  document.documentElement.style.setProperty("--y", e.clientY + "px");

  let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
  let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
  const card = document.getElementById("tiltCard");
  if (card) card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

toggleBtn.addEventListener("click", () => {
  // Toggle the type attribute
  const type =
    passInput.getAttribute("type") === "password" ? "text" : "password";
  passInput.setAttribute("type", type);

  // Update the SVG icon (Optional: Add a slash line when hidden)
  if (type === "text") {
    // SVG for "Eye Off" (Eye with a slash)
    eyeIcon.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>`;
  } else {
    // Original "Eye" SVG
    eyeIcon.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>`;
  }
});

gsap
  .timeline()
  .from(".t-load", {
    y: 30,
    opacity: 0,
    stagger: 0.3,
    duration: 1,
    ease: "power4.out",
  })
  .to(".intro", {
    delay: 1.5,
    duration: 1,
    clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
    ease: "expo.inOut",
  })
  .to(".login-container", { opacity: 1, duration: 1 });

function success() {
  const screen = document.getElementById("transition-screen");
  screen.style.display = "flex";

  const tl = gsap.timeline();

  tl.to(".login-container", {
    opacity: 0,
    scale: 0.9,
    duration: 0.4,
  })

    // box entry
    .from(".instruction-box", {
      opacity: 0,
      scale: 0.8,
      duration: 0.6,
      ease: "back.out(1.7)",
    })

    // title animation
    .from(".title", {
      opacity: 0,
      y: -20,
      duration: 0.5,
    })

    .from(
      ".subtitle",
      {
        opacity: 0,
        y: -10,
        duration: 0.4,
      },
      "-=0.3",
    )

    // lines appear one by one
    .from(".line", {
      opacity: 0,
      y: 15,
      stagger: 0.2,
      duration: 0.5,
    })

    // button appears last
    .from("#start-round", {
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      clearProps: "all", // important fix
    });
}

document.getElementById("start-round").addEventListener("click", () => {
  window.location.href = "round2/";
});

 async function check() {
  const pass = document.getElementById("pass").value;
  const set = document.getElementById("set").value.trim();
  const msg = document.getElementById("status-msg");

  let correctPass;
  switch (set) {
    case "1":
      correctPass = await generatePassword1();
      break;
    case "2":
      correctPass = await generatePassword2();
      break;
    case "3":
      correctPass = await generatePassword3();
      break;
    case "4":
      correctPass = await generatePassword4();
      break;
    default:
      msg.innerHTML = "Please enter a valid set number (1-4)";
      msg.style.color = "var(--neon)";
      return;
  }

  if (await hashPassword(pass) === correctPass) {
    localStorage.setItem("logged", "true");
    success();
  } else {
    msg.innerHTML = "ACCESS DENIED";
    msg.style.color = "var(--neon)";
    gsap.to(".card", { x: 10, repeat: 5, yoyo: true, duration: 0.05 });
  }
}

async function generatePassword1() {
  const fest = "antharya";
  const nums = [2, 0, 2, 6];

  let part1 = "";
  for (let i = 0; i < fest.length; i += 3) {
    part1 += fest[i];
  }

  let part2 = "";
  for (let i = nums.length - 1; i >= 0; i--) {
    if (i % 2 === 0) {
      part2 += nums[i];
    }
  }

  let part3 = fest.slice(2, 5).split("").reverse().join("");
  let symbol = "@";

  let password = part1 + part3 + part2 + symbol;

  while (password.length < 10) {
    password += "X";
  }

  return await hashPassword(password.slice(0, 10));
}

async function generatePassword2() {
  const fest = "antharya";
  const nums = [2, 0, 2, 6];

  let part1 = "";
  for (let i = fest.length - 1; i >= 0; i -= 2) {
    part1 += fest[i];
  }

  let part2 = "";
  for (let i = nums.length - 1; i >= 0; i--) {
    if (i % 2 !== 0) {
      part2 += nums[i];
    }
  }

  let part3 = fest.slice(1, 4).split("").reverse().join("");
  let symbol = "!";

  let password = part1 + part3 + part2 + symbol;

  while (password.length < 10) {
    password += "X";
  }

  return await hashPassword(password.slice(0, 10));
}

async function generatePassword3() {
  const fest = "antharya";
  const nums = [2, 0, 2, 6];

  let part1 = "";
  for (let i = 0; i < fest.length; i++) {
    if (i % 3 === 0) {
      part1 += fest[i];
    }
  }

  let part2 = "";
  for (let i = 0; i < nums.length; i++) {
    if (i % 2 === 0) {
      part2 += nums[i];
    }
  }

  let part3 = fest.slice(4, 7).split("").reverse().join("");
  let symbol = "$";

  let password = part1 + part3 + part2 + symbol;

  while (password.length < 10) {
    password += "X";
  }

  return await hashPassword(password.slice(0, 10));
}

async function generatePassword4() {
  const fest = "antharya";
  const nums = [2, 0, 2, 6];

  let part1 = "";
  for (let i = 2; i < fest.length; i += 3) {
    part1 += fest[i];
  }

  let part2 = "";
  for (let i = nums.length - 1; i >= 0; i--) {
    if (i % 2 === 1) {
      part2 += nums[i];
    }
  }

  let part3 = fest.slice(0, 3).split("").reverse().join("");
  let symbol = "%";

  let password = part1 + part3 + part2 + symbol;

  while (password.length < 10) {
    password += "X";
  }

  return await hashPassword(password.slice(0, 10));
}

async function hashPassword(password) {
  const encoder = new TextEncoder();          // convert string → bytes
  const data = encoder.encode(password);

  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");

  return hashHex;
}
