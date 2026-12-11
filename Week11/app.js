const scenarios = [
    {
      control: "ISO 27002:2022 — Control 7.3 (Securing Offices, Rooms & Facilities)",
      title: "Sensor Deployment Audit",
      desc: "Facilities management wants to install motion detectors across every room in the building, including the main staff cafeteria and the basement server room. Based on Slide 11, what is the best recommendation?",
      options: [
        "Install motion detectors in both rooms to maximize coverage.",
        "Deploy motion detectors in the server room where presence is unexpected, but skip the cafeteria where constant traffic renders them ineffective.",
        "Only install light sensors in the cafeteria and avoid sensors in the server room."
      ],
      answer: 1,
      explanation: "Slide 11 notes there is no point placing a motion detector in a high-traffic cafeteria, whereas in a server room—where no one is expected to be present at all times—it provides effective intrusion detection."
    },
    {
      control: "ISO 27002:2022 — Control 7.4 (Physical Security Monitoring)",
      title: "Alarm System Vulnerability",
      desc: "An intruder cuts the exposed power and communication cables leading to a local wall alarm before forcing open a restricted door. Which Control 7.4 principle was violated?",
      options: [
        "Alarms must be protected against tampering/disabling by attackers, and utility cables in key areas must be secured.",
        "Alarms should only ring locally and never alert a central monitoring room.",
        "Clear desk policy was not enforced."
      ],
      answer: 0,
      explanation: "Slide 12 & 13 emphasize protecting alarms so attackers cannot disable them, and carefully siting utilities (power/comms cabling) in key areas."
    },
    {
      control: "ISO 27002:2022 — Control 7.7 (Clear Desk & Clear Screen Policy)",
      title: "Accountability & Compliance",
      desc: "During an evening walkthrough, auditors find unlocked workstations and confidential printed reports left on desks. According to Slide 15, how is responsibility divided?",
      options: [
        "IT Security is solely responsible for locking staff computers every night.",
        "Employees are personally responsible for adhering to the policy, and managers are responsible for monitoring adherence.",
        "Only executives are subject to the Clear Desk Policy."
      ],
      answer: 1,
      explanation: "Slide 15 explicitly states: adherence is the personal responsibility of each employee, while monitoring adherence is their manager's responsibility."
    },
    {
      control: "Physical Security — Off-Site Working (Slide 16)",
      title: "Remote Worker Hardware Loss",
      desc: "A home worker's company laptop and a USB stick containing client records are stolen from their parked car. Which required off-site controls minimize data exposure?",
      options: [
        "Cryptographic controls (encryption) on laptop hard drives and portable media, plus policies against leaving equipment unattended in public view.",
        "Only a Windows screensaver password.",
        "Relying on the home worker's personal antivirus software."
      ],
      answer: 0,
      explanation: "Slide 16 mandates cryptographic controls on laptop drives and USB sticks, asset logging, authorization for off-site data, and keeping equipment out of public view."
    },
    {
      control: "Disaster Recovery Plan (DRP) — Slide 22",
      title: "Business Expansion Risk Drivers",
      desc: "Why does business expansion significantly increase the need for a robust Disaster Recovery Plan (DRP)?",
      options: [
        "Because companies revert from electronic storage back to paper archives.",
        "Because increased reliance on complex IT, interconnected networks (LAN/WAN/Internet), and broader employee data access increases both failure likelihood and external attack surfaces.",
        "Because local hardware locks become obsolete."
      ],
      answer: 1,
      explanation: "Slide 22 highlights that expansion increases IT reliance, system complexity, external network links, and user access—all raising failure and exploit risks."
    }
  ];
  
  const flashcards = [
    { front: "Control 7.3: Securing Offices, Rooms & Facilities", back: "Use motion, light, and heat sensors in restricted areas (like server rooms) where presence is not continuously expected." },
    { front: "Control 7.4: Physical Security Monitoring", back: "Alarms detect incidents and notify responders/monitoring rooms. They must be tamper-resistant and backed by clear incident response actions." },
    { front: "Local Security Environment (LSE) Workstation Rule", back: "Lock unattended workstations immediately using CTRL+ALT+DEL or Win + L, and secure hardware with Kensington locks." },
    { front: "Control 7.7: Clear Desk & Clear Screen", back: "No passwords on sticky notes; lock away USBs/DVDs and confidential papers daily; log off at the end of the workday." },
    { front: "Moving Property (On-Site & Off-Site)", back: "Maintain access control/chain of custody, use surveillance or security escorts, and conduct a risk + cost-benefit assessment." },
    { front: "Control 7.14: Secure Disposal & Cryptographic Erasure", back: "Authorized personnel must ensure data cannot be reconstructed (shredding, pulping, incinerating). If encrypted, erasing the encryption key suffices." }
  ];
  
  // State
  let currentScenario = 0;
  let score = 0;
  let answered = 0;
  let currentCard = 0;
  let isFlipped = false;
  
  // Tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
  
  // Render Scenario
  function loadScenario() {
    const s = scenarios[currentScenario];
    document.getElementById("scenario-control").textContent = s.control;
    document.getElementById("scenario-title").textContent = `Scenario ${currentScenario + 1} of ${scenarios.length}: ${s.title}`;
    document.getElementById("scenario-desc").textContent = s.desc;
  
    const optionsDiv = document.getElementById("scenario-options");
    optionsDiv.innerHTML = "";
    const feedback = document.getElementById("scenario-feedback");
    feedback.className = "feedback hidden";
    document.getElementById("next-scenario-btn").classList.add("hidden");
  
    s.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.onclick = () => checkAnswer(idx, btn);
      optionsDiv.appendChild(btn);
    });
  }
  
  function checkAnswer(selectedIdx, btnElement) {
    const s = scenarios[currentScenario];
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(b => b.disabled = true);
  
    answered++;
    const feedback = document.getElementById("scenario-feedback");
  
    if (selectedIdx === s.answer) {
      score++;
      btnElement.classList.add("correct");
      feedback.className = "feedback success";
      feedback.innerHTML = `<strong>Correct!</strong> ${s.explanation}`;
    } else {
      btnElement.classList.add("wrong");
      buttons[s.answer].classList.add("correct");
      feedback.className = "feedback error";
      feedback.innerHTML = `<strong>Incorrect.</strong> ${s.explanation}`;
    }
  
    document.getElementById("score").textContent = score;
    document.getElementById("total").textContent = answered;
    document.getElementById("next-scenario-btn").classList.remove("hidden");
  }
  
  document.getElementById("next-scenario-btn").addEventListener("click", () => {
    currentScenario = (currentScenario + 1) % scenarios.length;
    loadScenario();
  });
  
  document.getElementById("reset-btn").addEventListener("click", () => {
    score = 0;
    answered = 0;
    currentScenario = 0;
    document.getElementById("score").textContent = "0";
    document.getElementById("total").textContent = "0";
    loadScenario();
  });
  
  // Disposal Decision Engine
  function updateDisposal() {
    const lifecycle = document.getElementById("asset-lifecycle").value;
    const encryption = document.getElementById("asset-encryption").value;
    const medium = document.getElementById("asset-medium").value;
    const resultBox = document.getElementById("disposal-result");
  
    let recommendation = "";
  
    if (medium === "paper") {
      recommendation = `
        <strong>Required Method: Physical Destruction (Control 7.14)</strong><br/>
        Confidential paper documents cannot be digitally wiped. Use authorized personnel to destroy via <strong>cross-cut shredding, incinerating, or pulping</strong> so information cannot be reconstructed.
      `;
    } else if (encryption === "encrypted") {
      recommendation = `
        <strong>Required Method: Cryptographic Erasure (Slide 18 Exception)</strong><br/>
        Because strong encryption is active, <strong>only the encryption key needs to be deleted/erased</strong>. Physical destruction is not strictly required unless mandated by higher classification policy.
      `;
    } else if (lifecycle === "reuse") {
      recommendation = `
        <strong>Required Method: Secure Data Deletion (Reuse of Equipment — Slide 18)</strong><br/>
        Since the asset remains within the organization for reallocation or repurposing, perform certified <strong>cryptographic/software data wiping</strong> before assigning it to the next user.
      `;
    } else {
      recommendation = `
        <strong>Required Method: Physical Destruction (End of Life — Slide 18 & 19)</strong><br/>
        Because the unencrypted asset has reached End of Life, authorized personnel must perform <strong>on-site or certified off-site physical destruction</strong> (shredding, crushing, degaussing/incineration) so data is unreadable.
      `;
    }
  
    resultBox.innerHTML = recommendation;
  }
  
  ["asset-lifecycle", "asset-encryption", "asset-medium"].forEach(id => {
    document.getElementById(id).addEventListener("change", updateDisposal);
  });
  
  // Flashcards
  function renderFlashcard() {
    const fc = document.getElementById("flashcard");
    const front = document.getElementById("fc-front");
    const back = document.getElementById("fc-back");
  
    if (isFlipped) {
      fc.classList.add("flipped");
      front.style.display = "none";
      back.style.display = "block";
      back.textContent = flashcards[currentCard].back;
    } else {
      fc.classList.remove("flipped");
      back.style.display = "none";
      front.style.display = "block";
      front.innerHTML = `<strong>${flashcards[currentCard].front}</strong>`;
    }
    document.getElementById("fc-counter").textContent = `${currentCard + 1} / ${flashcards.length}`;
  }
  
  document.getElementById("flashcard").addEventListener("click", () => {
    isFlipped = !isFlipped;
    renderFlashcard();
  });
  
  document.getElementById("prev-fc").addEventListener("click", () => {
    currentCard = (currentCard - 1 + flashcards.length) % flashcards.length;
    isFlipped = false;
    renderFlashcard();
  });
  
  document.getElementById("next-fc").addEventListener("click", () => {
    currentCard = (currentCard + 1) % flashcards.length;
    isFlipped = false;
    renderFlashcard();
  });
  
  // Init
  loadScenario();
  updateDisposal();
  renderFlashcard();