const PROFILE = {
  name: "Nisal Dinupiya De Silva",
  role: "Electronic & Telecommunication Engineering Undergraduate",
  github: "https://github.com/nisal-desilva",
  summary:
    "Centralized hub of information about Individual and Group projects I have worked on."
};

const PROJECTS = [
  {
    id: "ei-chat-sdr",
    title: "Ei Chat — Off-Grid Encrypted SDR Group Chat",
    term: "Semester 3 · EN2130 Group Project",
    year: "2026",
    category: ["SDR & RF", "Networking", "Security", "Group Project"],
    status: "Completed",
    summary:
      "Seven-layer, four-user off-grid desktop chat application (text, photos, voice notes, video, and files) running directly over 4× ANTSDR E200 SDRs with DQPSK, FDMA + time-slotted receiver hopping, Selective Repeat ARQ, and X25519 + AES-256-GCM encryption.",
    myContribution:
      "Frames, data packetization, and throughput analysis: 2068-byte fixed frame format, 64-bit sliding sync detector, additive LFSR scrambler, CRC-32 checks, record segmentation, and link/airtime throughput modeling.",
    contributors: [
      {
        name: "N.D. De Silva (240099A)",
        role: "Framing, Packetization, Scrambling/CRC & Throughput",
        url: "https://github.com/nisal-desilva"
      },
      {
        name: "J.A.D.P. Piniwan (240514U)",
        role: "Physical Layer & RF (GNU Radio DQPSK, Sync, ANTSDR E200)",
        url: "https://github.com/piniwanjayasuriya-commits"
      },
      {
        name: "Y.V. Gunawardana (240202L)",
        role: "Reliable Delivery & Timing (Selective Repeat ARQ, SACK, RTO)",
        url: "https://github.com/Yenumi"
      },
      {
        name: "I.A. Gunawardena (240204U)",
        role: "Multiple Access & Security (FDMA Hopping, Beacon Sync, E2EE)",
        url: "https://github.com/isula2004"
      }
    ],
    techStack: [
      "GNU Radio 3.10",
      "ANTSDR E200 (AD9361)",
      "Python 3 & PyQt5",
      "ZeroMQ & XML-RPC",
      "DQPSK & RRC",
      "Selective Repeat ARQ",
      "X25519 / AES-256-GCM"
    ],
    highlights: [
      "Cut hardware two-board RTT from 2.53 s to 0.38 s by eliminating Windows buffer bloat with sample-counted TX pacing; verified 6 m+ 4-user indoor operation",
      "Fixed 2068-byte frames (500 kbit/s raw DQPSK) with 9-bit LFSR scrambling, CRC-32, and Selective Repeat ARQ (14×–42× Stop-and-Wait throughput in calibrated simulation)",
      "20 MHz-spaced FDMA with 1.5 s receiver-hopping slots, over-the-air beacon clock sync, TOFU key pinning, and --sim software-channel testing"
    ],
    githubUrl: "",
    videos: [
      { label: "Live Demo (YouTube Short)", url: "https://www.youtube.com/shorts/VKeidRMyECk" }
    ],
    images: [
      { src: "assets/ei-chat/hero-overview.webp", caption: "Off-grid 4-SDR group chat overview" },
      { src: "assets/ei-chat/architecture-hopping.webp", caption: "7-layer stack and 1.5 s receiver-hopping turns" },
      { src: "assets/ei-chat/ui-6m-test.webp", caption: "Direct chat, 6 m test photo, and TOFU key notice" },
      { src: "assets/ei-chat/ui-group-chat.webp", caption: "Group chat with PDF transfer and photo sharing" },
      { src: "assets/ei-chat/connection-details.webp", caption: "Live RTT (~503–531 ms), SACK/ARQ, and key codes" },
      { src: "assets/ei-chat/gnuradio-flowgraph.webp", caption: "GNU Radio DQPSK flowgraph with ZMQ & XML-RPC" }
    ]
  },
  {
    id: "usb-power-uart-module",
    title: "USB-C Power & Logic Breakout Module",
    term: "Individual Project",
    year: "2026",
    category: ["PCB & Hardware", "Mechanical CAD", "Individual Project"],
    status: "CAD Complete (Pending Fab)",
    summary:
      "Compact USB-C power and UART/logic breakout board designed in Altium Designer 23.9.2 alongside a matching 3D-printable base enclosure in SolidWorks 2026 for batch fabrication and ECAD/MCAD co-design practice.",
    myContribution:
      "End-to-end schematic capture, differential USB routing, DRC verification, 3D STEP export, and SolidWorks enclosure modeling with assembly clearance checks.",
    contributors: [
      {
        name: "N.D. De Silva",
        role: "ECAD & MCAD Design",
        url: "https://github.com/nisal-desilva"
      }
    ],
    techStack: [
      "Altium Designer 23.9.2",
      "SolidWorks 2026",
      "MCP2221A-I/SL",
      "AMS1117-3.3",
      "Molex USB-C 217179-0001",
      "STEP / 3D CAD"
    ],
    highlights: [
      "Routed 47.88 × 26.80 mm PCB with ground pour, USB_DP/DN differential pairs, 0 DRC errors, and Power_UART_PCB.step export",
      "Modeled USB_Enclosure_Base.SLDPRT (51.88 × 30.80 mm tray, 10.00 × 4.60 mm USB-C cutout) with four cylindrical standoffs to clear ~0.81 mm header pin protrusion",
      "Deferred batch fabrication, post-print J1/P1 fit checks, and the slip-on lid until hardware verification"
    ],
    githubUrl: "https://github.com/nisal-desilva/USB_Power_UART_Module",
    videos: [],
    images: [
      // Example once uploaded:
      // { src: "assets/usb-power-uart-module/pcb-3d.jpg", caption: "Altium 3D PCB / STEP export" },
      // { src: "assets/usb-power-uart-module/enclosure-assembly.jpg", caption: "SolidWorks base enclosure and clearance check" }
    ]
  },
  {
    id: "analog-solar-tracker",
    title: "Automatic Analog Solar Tracker",
    term: "Semester 3 · EN2091 Project",
    year: "2026",
    category: ["Analog Electronics", "Control Systems", "PCB & Hardware", "Group Project"],
    status: "Completed Prototype",
    summary:
      "Microcontroller-free single-axis solar tracker using dual BPW34 photodiodes, TL074 instrumentation and analog PID stages, a 1 kHz PWM speed path with comparator direction control, a MOSFET H-bridge driving a 12 V worm-gear motor, and a custom Altium PCB in a 3D-printed PLA+ enclosure.",
    myContribution:
      "Analog circuit design and schematic design, along with shared breadboard prototyping, hardware realization, and final testing.",
    contributors: [
      {
        name: "N.D. De Silva",
        role: "Circuit & Schematic Design, Hardware & Testing",
        url: "https://github.com/nisal-desilva"
      },
      {
        name: "Y.V. Gunawardana",
        role: "Enclosure & Schematic Design, Hardware & Testing",
        url: "https://github.com/Yenumi"
      },
      {
        name: "I.A. Gunawardena",
        role: "Component Selection & Circuit Simulations, Hardware & Testing",
        url: "https://github.com/isula2004"
      },
      {
        name: "J.A.D.P. Piniwan",
        role: "Circuit Design & PCB Routing, Hardware & Testing",
        url: "https://github.com/piniwanjayasuriya-commits"
      }
    ],
    techStack: [
      "Analog PID Control",
      "TL074 Op-Amps",
      "BPW34 Photodiodes",
      "MOSFET H-Bridge",
      "Altium Designer",
      "LTspice",
      "SolidWorks (PLA+)"
    ],
    highlights: [
      "Achieved zero steady-state pointing error under a fixed light source with tuned analog PID gains (Kp ≈ 1.6, Ki ≈ 368 s⁻¹)",
      "Measured ~50 mA idle supply current and up to ~120 mA during tracking from regulated ±12 V rails (18650 battery pack)",
      "Identified future upgrades including weatherproofing, solar battery charging, end-stop limit switches, low-light behavior, and dual-axis tracking"
    ],
    githubUrl: "https://github.com/isula2004/Analog-Solar-Tracker", // Add GitHub repo URL if you have one for this project
    videos: [
      { label: "Product Functionality", url: "https://www.youtube.com/shorts/CiMvVvScDIE" }
    ],
    images: [
      { src: "assets/analog-solar-tracker/automatic-analog-solar-tracker-thumb.jpeg", caption: "Final Product" },
      { src: "assets/analog-solar-tracker/automatic-analog-solar-tracker-prototype.jpeg", caption: "Breadboard Prototype" },
      { src: "assets/analog-solar-tracker/automatic-analog-solar-tracker-pcb.jpeg", caption: "PCB" },
      { src: "assets/analog-solar-tracker/automatic-analog-solar-tracker-enclosure.png", caption: "Enclosure Design" },
      { src: "assets/analog-solar-tracker/automatic-analog-solar-tracker-progress.jpeg", caption: "Team in work" },
      { src: "assets/analog-solar-tracker/automatic-analog-solar-tracker-team.jpeg", caption: "Team" }
    ]
  },
  {
    id: "zone-noise-monitor",
    title: "Z.O.N.E. — Zonal Observer for Noise Evaluation",
    term: "Semester 2 · EN1190 Group Project",
    year: "2026",
    category: ["Embedded", "IoT", "PCB & Hardware", "Group Project"],
    status: "Near-Product / Pilot-Ready",
    summary:
      "Wall-mounted automated noise monitoring and alert system built on an ESP32-S3 with three I2S MEMS microphones, a custom addressable LED 3-digit display and warning ring, voice alerts via MAX98357A, and a mobile app synced via BLE and Firebase.",
    myContribution:
      "Core operating algorithm and alert/threshold logic design, firmware development, input/output component selection, and custom LED display design and creation within the enclosure.",
    contributors: [
      {
        name: "J.A.D.P. Piniwan",
        role: "PCB Design, Controller/Power Selection & BOM",
        url: "https://github.com/piniwanjayasuriya-commits"
      },
      {
        name: "N.D. De Silva",
        role: "Algorithm & Firmware, I/O Selection & Display/Enclosure",
        url: "https://github.com/nisal-desilva"
      },
      {
        name: "Y.V. Gunawardana",
        role: "Enclosure Design, Material Selection & BOM",
        url: "https://github.com/Yenumi"
      },
      {
        name: "I.A. Gunawardena",
        role: "PCB Design & App-Device Communication Network",
        url: "https://github.com/isula2004"
      }
    ],
    techStack: [
      "ESP32-S3-WROOM-1",
      "INMP441 I2S Mics",
      "MAX98357A I2S Amp",
      "Addressable LEDs",
      "BLE & Firebase",
      "LittleFS",
      "SolidWorks 2025"
    ],
    highlights: [
      "Validated with a 68-student survey and university Head Librarian feedback; displays live noise as a threshold percentage rather than raw dB",
      "Measured sound fluctuations up to ~30 m; power draw ~4 W avg / 5.35 W max locally and ~5.70 W avg / 7.15 W max with Wi-Fi",
      "Estimated prototype BOM of 28,580 LKR (~42,870 LKR small-scale unit price with 50% markup); future work includes slimmer speaker/enclosure (<60 mm) and direction sensing"
    ],
    githubUrl: "https://github.com/nisal-desilva/ZONE_by_EIGENSS",
    videos: [
      { label: "Product Functionality", url: "https://youtu.be/Lzxo4eVx1vI?si=kTWgu-562Wmc5gsK" },
      { label: "Mobile Application", url: "https://youtu.be/krePlFH0dU4?si=mBYLuFB5Yq9Pesvu" },
      { label: "Demonstration", url: "https://youtu.be/_gyFG2sRSwo?si=zq7Iy70Opn4xorA_" }
    ],
    images: [
      
      { src: "assets/zone-noise-monitor/initial_design.jpeg", caption: "Initial Handsketches" },
      { src: "assets/zone-noise-monitor/display_in_progress.jpeg", caption: "Display Creation in progress" },
      { src: "assets/zone-noise-monitor/app_interface.jpeg", caption: "Interface of Mobile Application" },
      { src: "assets/zone-noise-monitor/final_product_in_action.jpeg", caption: "Z.O.N.E. unit in Action" },
      { src: "assets/zone-noise-monitor/group_photo.jpeg", caption: "Team Eigenss with Z.O.N.E" }
    ]
  },
  {
    id: "driver-drowsiness-pi",
    title: "Smart Anti-Sleep Safety Alert for Drivers (Prototype)",
    term: "Term 01 · Group Project",
    year: "2025",
    category: ["Embedded", "Computer Vision", "Group Project"],
    status: "Prototype",
    summary:
      "Real-time Raspberry Pi 4 drowsiness prototype using OpenCV and Dlib facial landmarks to track Eye Aspect Ratio (EAR), paired with low-light enhancement, OLED/LED/buzzer alerts, and Telegram notifications.",
    myContribution:
      "Algorithm Design, Alert logic and Hardware implementation",
    contributors: [
      { name: "Dananjaya R.P.A.", role: "Team Member", url: "https://github.com/AnushaDananjaya" },
      { name: "De Silva N.D.", role: "Team Member", url: "https://github.com/nisal-desilva" },
      { name: "Dewmina K.U.", role: "Team Member", url: "https://github.com/KUDewmina" },
      { name: "Didulanga M.I.", role: "Team Leader", url: "https://github.com/inethdidu-hub" }
    ],
    techStack: [
      "Raspberry Pi 4",
      "Python",
      "OpenCV",
      "Dlib",
      "NumPy / SciPy",
      "SSD1306 OLED",
      "Telegram Bot API"
    ],
    highlights: [
      "~150–300 ms alert response time and >90% accuracy in well-lit tests",
      "CLAHE + gamma brightness adaptation and frame-buffer flushing for lower latency",
      "Noted limits: complete darkness (non-IR camera), reflective spectacles, and camera distance"
    ],
    githubUrl: "https://github.com/nisal-desilva/Driver_Drowsiness_Detection", // Leave empty when no repo exists
    videos: [
      { label: "Prototype Demonstration", url: "https://youtu.be/79d__EV8C3w?si=4DM_LB9XS-uMT2Cw" },
      { label: "Final Presentation", url: "https://youtu.be/25qhHB51Hf8?si=TKtCUfDrDQ3yD5Zr" }
    ],
    images: [
      {
        src: "assets/driver-drowsiness-pi/Basic_Circuit_Diagram.jpg",
        caption: "Basic Circuit Diagram"
      },
      {
        src: "assets/driver-drowsiness-pi/Outer_View.jpg",
        caption: "Outer View"
      },
      {
        src: "assets/driver-drowsiness-pi/Complete_Setup.jpg",
        caption: "Complete Setup"
      },
      {
        src: "assets/driver-drowsiness-pi/Group_Photo.jpg",
        caption: "Group Photo"
      }
    ]
  }
];
