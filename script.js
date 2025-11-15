const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');

// Form references
const loginForm = document.querySelector('#login-form');
const registerForm = document.querySelector('#register-form');

registerLink.addEventListener('click', (e) => {
    e.preventDefault(); // ← this prevents the scroll
    wrapper.classList.add('active');
});

loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.remove('active');
});


btnPopup.addEventListener('click', () => {
    wrapper.classList.add('active-popup');
});

iconClose.addEventListener('click', () => {
    wrapper.classList.remove('active-popup');
});

// Prevent form from refreshing the page
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log("Login submitted");
        // Do something or keep popup open
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        console.log("Register submitted");
        // Do something or keep popup open
    });
}

document.querySelectorAll('a[href="#"]').forEach(link => {
  link.addEventListener('click', e => e.preventDefault());
});






    const plantVideo = document.querySelector('.growing-plant');

    plantVideo.addEventListener('mouseenter', () => {
        plantVideo.currentTime = 0;
        plantVideo.play();
    });

    plantVideo.addEventListener('mouseleave', () => {
        plantVideo.pause();
        plantVideo.currentTime = plantVideo.duration; // jump to last frame
    });




  document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll('.card');
  
  if (cards.length === 0) {
    console.warn('No cards found with class ".card"');
    return;
  }

  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Fly in when entering viewport
        entry.target.classList.add('active');
        entry.target.classList.remove('inactive');
      } else {
        // Fly out when leaving viewport
        entry.target.classList.remove('active');
        entry.target.classList.add('inactive');
      }
    });
  }, observerOptions);

  // Initialize all cards as inactive (hidden)
  cards.forEach(card => {
    card.classList.add('inactive');
    observer.observe(card);
  });
});


document.addEventListener('DOMContentLoaded', function() {
  // Initialize cards with animation
  const cards = document.querySelectorAll('.card');
  
  // Add animation classes with delay
  cards.forEach((card, index) => {
    // Set delay based on index
    const delay = index * 150;
    
    // Apply animation after delay
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, delay);
    
    // Initial state
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  // For demonstration - log when cards are loaded
  console.log('WELLBE platform features loaded successfully');
});






const plantState = {
    water: 0,
    sleep: 0,
    activity: 0
};

let growthAnimation;
let currentGrowthPercent = 0;
const totalFrames = 90; // Adjust based on your animation's total frames

// DOM Elements
const statusMessage = document.getElementById('statusMessage');
const waterProgress = document.getElementById('waterProgress');
const sleepProgress = document.getElementById('sleepProgress');
const activityProgress = document.getElementById('activityProgress');
const waterText = document.getElementById('waterText');
const sleepText = document.getElementById('sleepText');
const activityText = document.getElementById('activityText');

document.addEventListener('DOMContentLoaded', function() {
    initPlant();
});

function initPlant() {
    loadLottieAnimation();
    updateProgressBars();
}

function loadLottieAnimation() {
    if (typeof lottie !== 'undefined') {
        growthAnimation = lottie.loadAnimation({
            container: document.getElementById('growthIcon'),
            renderer: 'svg',
            loop: false,
            autoplay: false,
            path: 'AnimationPlant.json'
        });
        
        // Hide initially and show empty state
        growthAnimation.goToAndStop(0, true);
        document.getElementById('growthIcon').style.opacity = 0;
        
        // Listen when animation is ready
        growthAnimation.addEventListener('DOMLoaded', function() {
            totalFrames = growthAnimation.totalFrames;
        });
    } else {
        console.error("Lottie library not loaded");
    }
}



function updatePlant() {
    // Calculate total possible points
    const totalPossible = 8 + 8 + 10; // water + sleep + activity max
    const achieved = plantState.water + plantState.sleep + plantState.activity;
    const targetPercent = achieved / totalPossible;
    
    // Smooth growth animation
    animateGrowth(targetPercent);
    updateStatusMessage(targetPercent);
}

function animateGrowth(targetPercent) {
    const targetFrame = Math.floor(targetPercent * totalFrames);
    
    // Smooth transition (2% growth per frame)
    if (currentGrowthPercent < targetPercent) {
        currentGrowthPercent = Math.min(currentGrowthPercent + 0.005, targetPercent);
        const frame = Math.floor(currentGrowthPercent * totalFrames);
        
        growthAnimation.goToAndStop(frame, true);
        
        // Fade in effect
        document.getElementById('growthIcon').style.opacity = 
            Math.min(1, currentGrowthPercent * 1.5); // Faster visibility
        
        // Continue animating until target reached
        if (currentGrowthPercent < targetPercent) {
            requestAnimationFrame(() => animateGrowth(targetPercent));
        
        }
    }
}

function updateStatusMessage(growthPercent) {
    if (growthPercent >= 0.95) {
        statusMessage.textContent = "🌸 Amazing! Your plant is thriving!";
        statusMessage.style.backgroundColor = "#e8f5e9";
        statusMessage.style.color = "#2e7d32";
    } else if (growthPercent >= 0.6) {
        statusMessage.textContent = "🌿 Looking good! Your plant is growing well!";
        statusMessage.style.backgroundColor = "#e8f5e9";
        statusMessage.style.color = "#2e7d32";
    } else if (growthPercent >= 0.3) {
        statusMessage.textContent = "🌱 Nice! Your plant is sprouting!";
        statusMessage.style.backgroundColor = "#fff8e1";
        statusMessage.style.color = "#ff8f00";
    } else {
        statusMessage.textContent = "☀️ Keep going! Your plant is just starting.";
        statusMessage.style.backgroundColor = "#ffebee";
        statusMessage.style.color = "#c62828";
    }
}

function updateProgressBars() {
    waterProgress.style.width = `${(plantState.water / 8) * 100}%`;
    sleepProgress.style.width = `${(plantState.sleep / 8) * 100}%`;
    activityProgress.style.width = `${(plantState.activity / 10) * 100}%`;

    waterText.textContent = `${plantState.water}/8 glasses`;
    sleepText.textContent = `${plantState.sleep}/8 hours`;
    activityText.textContent = `${plantState.activity}/10k steps`;
}

function logWater() {
    if (plantState.water < 8) {
        plantState.water++;
        updatePlant();
        updateProgressBars();
    }
}

function logSleep() {
    if (plantState.sleep < 8) {
        plantState.sleep++;
        updatePlant();
        updateProgressBars();
    }
}

function logActivity() {
    if (plantState.activity < 10) {
        plantState.activity++;
        updatePlant();
        updateProgressBars();
    }
}





document.addEventListener('DOMContentLoaded', function() {
    // Chatbot data - all predefined responses
const chatbotData = {
    "main_menu": {
        message: "What health topic do you need help with today?",
        options: [
            { text: "🍎 Nutrition", next: "nutrition" },
            { text: "😴 Sleep", next: "sleep" },
            { text: "💪 Fitness", next: "fitness" },
            { text: "🧠 Mental Health", next: "mental_health" }
        ]
    },
    "nutrition": {
        message: "What about nutrition concerns you?",
        options: [
            { text: "Weight management", next: "weight_management" },
            { text: "Healthy eating basics", next: "healthy_eating" },
            { text: "Special diets", next: "special_diets" },
            { text: "↩ Back to topics", next: "main_menu" }
        ]
    },
    "sleep": {
        message: "What sleep issue would you like help with?",
        options: [
            { text: "Sleep quality", next: "sleep_quality" },
            { text: "Sleep schedule", next: "sleep_schedule" },
            { text: "Sleep environment", next: "sleep_environment" },
            { text: "↩ Back to topics", next: "main_menu" }
        ]
    },
    "fitness": {
        message: "What fitness topic are you interested in?",
        options: [
            { text: "Getting started", next: "getting_started" },
            { text: "Workout plans", next: "workout_plans" },
            { text: "Staying motivated", next: "motivation" },
            { text: "↩ Back to topics", next: "main_menu" }
        ]
    },
    "mental_health": {
        message: "What mental health topic would you like support with?",
        options: [
            { text: "Stress management", next: "stress_management" },
            { text: "Mood improvement", next: "mood_improvement" },
            { text: "Mindfulness", next: "mindfulness" },
            { text: "↩ Back to topics", next: "main_menu" }
        ]
    },
    
    // Nutrition sub-topics
    "weight_management": {
        message: "Healthy weight management tips:\n\n• Eat balanced meals with protein, fiber, and healthy fats\n• Stay hydrated (aim for 8 glasses/day)\n• Practice portion control\n• Include 30 mins of activity daily\n• Get 7-8 hours of sleep nightly",
        options: [
            { text: "Meal planning tips", next: "meal_planning" },
            { text: "Continue to Login", next: null }
        ]
    },
    "healthy_eating": {
        message: "Healthy eating basics:\n\n• Fill half your plate with vegetables\n• Choose whole grains over refined\n• Include lean proteins\n• Limit processed foods\n• Enjoy treats in moderation",
        options: [
            { text: "Healthy snack ideas", next: "healthy_snacks" },
            { text: "Continue to Login", next: null }
        ]
    },
    "meal_planning": {
        message: "Simple meal planning:\n\n1. Plan 3 meals + 2 snacks daily\n2. Prep ingredients on weekends\n3. Use leftovers creatively\n4. Keep healthy staples on hand\n5. Try batch cooking",
        options: [
            { text: "Continue to Login", next: null }
        ]
    },
    
    // Sleep sub-topics
    "sleep_quality": {
        message: "Improving sleep quality:\n\n• Maintain consistent sleep/wake times\n• Create a relaxing bedtime routine\n• Keep bedroom cool (60-67°F)\n• Limit caffeine after 2pm\n• Reduce screen time before bed",
        options: [
            { text: "Sleep aids", next: "sleep_aids" },
            { text: "Continue to Login", next: null }
        ]
    },
    "sleep_environment": {
        message: "Optimizing sleep environment:\n\n• Use blackout curtains\n• Try white noise machine\n• Invest in comfortable mattress\n• Keep bedroom clutter-free\n• Reserve bed for sleep only",
        options: [
            { text: "Continue to Login", next: null }
        ]
    },
    
    // Fitness sub-topics
    "getting_started": {
        message: "Getting started with fitness:\n\n• Start with 10-15 mins daily\n• Focus on consistency over intensity\n• Include cardio + strength\n• Listen to your body\n• Track progress",
        options: [
            { text: "Beginner exercises", next: "beginner_exercises" },
            { text: "Continue to Login", next: null }
        ]
    },
    "beginner_exercises": {
        message: "Beginner exercises to try:\n\n• Walking\n• Bodyweight squats\n• Wall push-ups\n• Standing calf raises\n• Stretching",
        options: [
            { text: "Continue to Login", next: null }
        ]
    },
    
    // Mental health sub-topics
    "stress_management": {
        message: "Stress management techniques:\n\n• Deep breathing exercises\n• Regular physical activity\n• Time management strategies\n• Social connection\n• Relaxation techniques",
        options: [
            { text: "Quick stress relievers", next: "quick_stress_relief" },
            { text: "Continue to Login", next: null }
        ]
    },
    "quick_stress_relief": {
        message: "Quick stress relievers:\n\n• 5-minute meditation\n• Progressive muscle relaxation\n• Short walk outside\n• Listening to calming music\n• Journaling thoughts",
        options: [
            { text: "Continue to Login", next: null }
        ]
    },
    
    // Special cases
    "special_diets": {
        message: "For special diet needs:\n\nPlease consult with a registered dietitian or healthcare provider for personalized advice on:\n• Food allergies\n• Medical conditions\n• Dietary restrictions\n• Supplement needs",
        options: [
            { text: "Continue to Login", next: null }
        ]
    }
};

    const startBtn = document.getElementById('start-chat-btn');
    const introScreen = document.getElementById('chat-intro');
    const chatBox = document.getElementById('chat-box');
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const loginForm = document.querySelector('.form-box.login');

    function displayMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', isUser ? 'user-message' : 'bot-message');
        text.split('\n').forEach((line, i) => {
            if (i > 0) messageDiv.appendChild(document.createElement('br'));
            messageDiv.appendChild(document.createTextNode(line));
        });
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function displayOptions(options) {
        const optionsContainer = document.createElement('div');
        optionsContainer.classList.add('options-container');

        options.forEach(option => {
            const button = document.createElement('button');
            button.classList.add('option-btn');
            button.textContent = option.text;
            button.onclick = () => {
                displayMessage(option.text, true);
                if (option.next) {
                    setTimeout(() => showChatbotStep(option.next), 500);
                } else {
                    setTimeout(() => triggerLoginPopup(), 500);
                }
            };
            optionsContainer.appendChild(button);
        });

        chatMessages.appendChild(optionsContainer);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showChatbotStep(step) {
        const stepData = chatbotData[step];
        if (!stepData) return;

        displayMessage(stepData.message, false);

        if (stepData.options && stepData.options.length > 0) {
            displayOptions(stepData.options);
        } else {
            // No more options, show "Continue"
            displayOptions([{ text: "Continue", next: null }]);
        }
    }

    function triggerLoginPopup() {
        const wrapper = document.querySelector('.wrapper');
        if (wrapper) {
            wrapper.classList.add('active-popup');
        }
    }


    startBtn.addEventListener('click', () => {
        introScreen.classList.add('hidden');
        chatBox.classList.remove('hidden');
        showChatbotStep('main_menu');
    });

    userInput.disabled = true;
    sendBtn.disabled = true;
});