const poses = [
  {
    name: "Vrikshasana",  
    image: "yoga1.jpg",
    keypoints: [
      { x: 300, y: 100, score: 1.0, name: 'nose' },
      { x: 295, y: 120, score: 1.0, name: 'left_eye' },
      { x: 305, y: 120, score: 1.0, name: 'right_eye' },
      { x: 290, y: 130, score: 1.0, name: 'left_ear' },
      { x: 310, y: 130, score: 1.0, name: 'right_ear' },
      { x: 300, y: 180, score: 1.0, name: 'left_shoulder' },
      { x: 300, y: 180, score: 1.0, name: 'right_shoulder' },
      { x: 300, y: 230, score: 1.0, name: 'left_elbow' },
      { x: 300, y: 230, score: 1.0, name: 'right_elbow' },
      { x: 300, y: 280, score: 1.0, name: 'left_wrist' },
      { x: 300, y: 280, score: 1.0, name: 'right_wrist' },
      { x: 300, y: 350, score: 1.0, name: 'left_hip' },
      { x: 300, y: 350, score: 1.0, name: 'right_hip' },
      { x: 295, y: 450, score: 1.0, name: 'left_knee' },
      { x: 305, y: 450, score: 1.0, name: 'right_knee' },
      { x: 295, y: 550, score: 1.0, name: 'left_ankle' },
      { x: 305, y: 550, score: 1.0, name: 'right_ankle' },
    ]
  },
  {
    name: "Tadasana", 
    image: "yoga4.jpg",
    keypoints: [
      { x: 300, y: 100, score: 1.0, name: 'nose' },
      { x: 295, y: 120, score: 1.0, name: 'left_eye' },
      { x: 305, y: 120, score: 1.0, name: 'right_eye' },
      { x: 290, y: 130, score: 1.0, name: 'left_ear' },
      { x: 310, y: 130, score: 1.0, name: 'right_ear' },
      { x: 300, y: 180, score: 1.0, name: 'left_shoulder' },
      { x: 300, y: 180, score: 1.0, name: 'right_shoulder' },
      { x: 300, y: 230, score: 1.0, name: 'left_elbow' },
      { x: 300, y: 230, score: 1.0, name: 'right_elbow' },
      { x: 300, y: 280, score: 1.0, name: 'left_wrist' },
      { x: 300, y: 280, score: 1.0, name: 'right_wrist' },
      { x: 300, y: 350, score: 1.0, name: 'left_hip' },
      { x: 300, y: 350, score: 1.0, name: 'right_hip' },
      { x: 295, y: 450, score: 1.0, name: 'left_knee' },
      { x: 305, y: 400, score: 1.0, name: 'right_knee' },
      { x: 295, y: 550, score: 1.0, name: 'left_ankle' },
      { x: 305, y: 500, score: 1.0, name: 'right_ankle' },
    ]
  },
  {
    name: "Bird-Dog Pose",
    image: "yoga3.jpg",
    keypoints: [
      { x: 200, y: 150, score: 1.0, name: 'nose' },
      { x: 190, y: 160, score: 1.0, name: 'left_eye' },
      { x: 210, y: 160, score: 1.0, name: 'right_eye' },
      { x: 180, y: 170, score: 1.0, name: 'left_ear' },
      { x: 220, y: 170, score: 1.0, name: 'right_ear' },
      { x: 180, y: 250, score: 1.0, name: 'left_shoulder' },
      { x: 220, y: 250, score: 1.0, name: 'right_shoulder' },
      { x: 130, y: 350, score: 1.0, name: 'left_elbow' },
      { x: 270, y: 350, score: 1.0, name: 'right_elbow' },
      { x: 100, y: 450, score: 1.0, name: 'left_wrist' },
      { x: 300, y: 450, score: 1.0, name: 'right_wrist' },
      { x: 200, y: 350, score: 1.0, name: 'left_hip' },
      { x: 220, y: 350, score: 1.0, name: 'right_hip' },
      { x: 150, y: 450, score: 1.0, name: 'left_knee' },
      { x: 250, y: 450, score: 1.0, name: 'right_knee' },
      { x: 150, y: 550, score: 1.0, name: 'left_ankle' },
      { x: 250, y: 550, score: 1.0, name: 'right_ankle' },
    ]
  }
];
const images = [
  { src: "yoga1.jpg", name: "Vrikshasana" },
  { src: "yoga4.jpg", name: "Tadasana" },
  { src: "yoga3.jpg", name: "Bird-Dog Pose" },
];

const dropdownContent = document.getElementById("imageList");
const dropbtn = document.querySelector(".dropbtn");
const bigImage = document.getElementById("bigImage");

images.forEach(image => {
  let item = document.createElement("div");
  let img = document.createElement("img");
  let text = document.createElement("span");

  img.src = image.src;
  text.textContent = image.name;
  item.appendChild(img);
  item.appendChild(text);
  
  item.addEventListener("click", () => {
      bigImage.src = image.src;
      dropbtn.textContent = image.name;
      dropdownContent.style.display = "none";
  });
  dropdownContent.appendChild(item);
});

dropbtn.addEventListener("click", () => {
  dropdownContent.style.display = dropdownContent.style.display === "block" ? "none" : "block";
});




let video = document.getElementById('video');
let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');
let feedback = document.getElementById('feedback');
let detector;

async function init() { //async ka matlab hai ki is function ke andar hum promises (like data loading) ka use kar sakte hain, jo time lete hain.
  // Load the MoveNet model
  detector = await poseDetection.createDetector(poseDetection.SupportedModels.MoveNet);

  // Access the webcam
  navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
    video.srcObject = stream;
    video.addEventListener('loadeddata', predict);
  });
}

async function predict() {
  const poses = await detector.estimatePoses(video);

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw video frame
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  if (poses.length > 0) {
    const keypoints = poses[0].keypoints;

    // Draw keypoints and skeleton
    drawKeypoints(keypoints);
    drawSkeleton(keypoints);

    // Compare pose
    checkPose(keypoints);
  }

  requestAnimationFrame(predict);
}

function drawKeypoints(keypoints) {
  ctx.fillStyle = 'red';
  keypoints.forEach(keypoint => {
      if (keypoint.score > 0.5) {
          ctx.beginPath();
          ctx.arc(keypoint.x - 35, keypoint.y, 5, 0, 2 * Math.PI); //5px ka redius ke liye h 0, 2 * Math.PI: Yeh full circle (360 degrees) banane ke liye ha
          ctx.fill();
      }
  });
}



function drawSkeleton(keypoints) {
  const adjacentPairs = poseDetection.util.getAdjacentPairs(poseDetection.SupportedModels.MoveNet);
  ctx.strokeStyle = 'green';
  ctx.lineWidth = 2;
  adjacentPairs.forEach(([i, j]) => {
      const kp1 = keypoints[i];
      const kp2 = keypoints[j];
      if (kp1.score > 0.5 && kp2.score > 0.5) {
          ctx.beginPath();
          ctx.moveTo(kp1.x - 35, kp1.y); // Add 10px to x-coordinate
          ctx.lineTo(kp2.x - 35, kp2.y); // Add 10px to x-coordinate
          ctx.stroke();
      }
  });
}

let isCounting = false; // Flag to check if counting is ongoing
let timer = 0; // Timer counter
let timerInterval = null; // To hold the interval ID
let previousFeedback = ''; // To store previous feedback and check for the change

// Function to update the timer on the page
function updateTimerDisplay() {
  document.getElementById('timerDisplay').textContent = `Time: ${timer}s`;
  if (timer >= 10) {
    clearInterval(timerInterval); // Stop the timer when 10 seconds is reached
    isCounting = false;
    alert('Great! Tumne complete kar liya hai!');    
  }
}

function checkPose(keypoints) {
  // Example: like Tadasana
  const leftWrist = keypoints.find(kp => kp.name === 'left_wrist');
  const rightWrist = keypoints.find(kp => kp.name === 'right_wrist');
  const nose = keypoints.find(kp => kp.name === 'nose');

  if (leftWrist.score > 0.5 && rightWrist.score > 0.5 && nose.score > 0.5) {
    if (leftWrist.y < nose.y && rightWrist.y < nose.y) {
      feedback.textContent = 'Great! Arms are raised.';

      if (previousFeedback !== 'Great! Arms are raised.') {
        previousFeedback = 'Great! Arms are raised.';
        if (!isCounting) {
          isCounting = true;
          timerInterval = setInterval(() => {
            timer++;
            updateTimerDisplay(); 
          }, 1000); 
        }
      }
    } else {
      feedback.textContent = 'Raise your arms above your head.';
    }
  } else {
    feedback.textContent = 'Move into view.';
  }
    if (feedback.textContent !== 'Great! Arms are raised.') {
    if (isCounting) {
      clearInterval(timerInterval); // Stop counting
      isCounting = false; // Reset the counting flag
      previousFeedback = ''; // Reset previousFeedback when timer stops
    }
  }
}


init();


