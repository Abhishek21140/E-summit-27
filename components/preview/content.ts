export type Speaker = { name: string; role: string; photo: string };

export const SPEAKERS_A: Speaker[] = [
  { name: "Ashneer Grover", role: "Co-founder, BharatPe", photo: "/presentspeaker/ashneer2.jpg" },
  { name: "Aman Gupta", role: "Co-founder, boAt", photo: "/presentspeaker/amangupta.jpg" },
  { name: "Ankur Warikoo", role: "Founder, Webveda", photo: "/presentspeaker/ankur.png" },
  { name: "Sandeep Jain", role: "Founder, GeeksforGeeks", photo: "/pastspeaker/Sandeep Jain.jpg" },
  { name: "Dr Sangita Reddy", role: "Managing Director, Apollo Hospitals", photo: "/pastspeaker/Dr. Sangita Reddy.jpg" },
  { name: "Anubhav Dubey", role: "Co-founder, Chai Sutta Bar", photo: "/pastspeaker/Anubhav Dube.jpg" },
  { name: "Gaurav Agarwal", role: "Co-founder, 1mg", photo: "/pastspeaker/Gaurav Agarwal.jpg" },
  { name: "Amit Kumar Agarwal", role: "Founder, NoBroker", photo: "/pastspeaker/Amit Kumar Agarwal.jpg" },
  { name: "Dharamveer Singh Chauhan", role: "Co-founder, Zostel", photo: "/pastspeaker/Dharamveer Singh Chouhan.jpg" },
  { name: "Sanjay Sethi", role: "Co-founder, ShopClues", photo: "/pastspeaker/sanjaysethi.png" },
  { name: "Col. Rajeev Bharwan", role: "Indian Army veteran", photo: "/presentspeaker/colrajeev3.png" },
  { name: "Amitava Saha", role: "Co-founder, XpressBees", photo: "/pastspeaker/AmitavaSaha.jpeg" },
];

export const SPEAKERS_B: Speaker[] = [
  { name: "Ankit Aggarwal", role: "Founder, Unstop", photo: "/pastspeaker/Ankit Aggarwal.jpg" },
  { name: "Kalika Bali", role: "Microsoft Research India", photo: "/presentspeaker/kalikabali.png" },
  { name: "Vishal Jindal", role: "Co-founder, Biryani By Kilo", photo: "/pastspeaker/Vishal Jindal.jpg" },
  { name: "Kaustav Mukherjee", role: "Managing Director, BCG", photo: "/pastspeaker/Kaustav Mukherjee.jpg" },
  { name: "Amit Somani", role: "Managing Partner, Prime Venture Partners", photo: "/pastspeaker/Amit Somani.jpg" },
  { name: "Piyush Agarwal", role: "Founder, Cricbuzz", photo: "/pastspeaker/Piyush Agarwal.jpg" },
  { name: "Deepak Tuli", role: "Co-founder, Goibibo", photo: "/pastspeaker/Deepak Tuli.jpg" },
  { name: "Priya Sharma", role: "Co-founder, ZestMoney", photo: "/pastspeaker/Priya Sharma.jpg" },
  { name: "Garv Malik", role: "CMO, slice", photo: "/pastspeaker/Garv Malik.jpg" },
  { name: "Sahil Makkar", role: "Partner, India Quotient", photo: "/presentspeaker/sahilmakkar.png" },
  { name: "Anand Nahar", role: "Founder, Zorko", photo: "/presentspeaker/anandNahar.png" },
  { name: "Gunjan Shukla", role: "Global Head of Finance, Prosus", photo: "/presentspeaker/gunjanshukla.png" },
];

export type Photo = { src: string; alt: string; caption: string };

export const PHOTOS: Photo[] = [
  { src: "/gallery/_DSC0302.png", alt: "A packed auditorium facing the E-Summit stage", caption: "The main hall" },
  { src: "/gallery/1_dELcJxPKfHATwDeQVJZT4w 3.png", alt: "A speaker answering a question from the stage", caption: "On stage" },
  { src: "/gallery/DSC02889 2.png", alt: "Three panelists seated at a table with microphones", caption: "Panel discussion" },
  { src: "/gallery/_DSC0012-2.png", alt: "Students working on laptops during a competition", caption: "Competition round" },
  { src: "/gallery/DSC_0954 2.png", alt: "A presenter on stage in front of a screen listing the events", caption: "Opening night" },
  { src: "/gallery/IMG_6061 2.png", alt: "An attendee asking a question into a microphone", caption: "Questions from the floor" },
  { src: "/gallery/DSC_0959 2.png", alt: "The E-Cell team in a group photo", caption: "The E-Cell team" },
];

export type Partner = { name: string; logo: string; w: number; h: number };

export const PARTNERS: Partner[] = [
  { name: "Inflection Point Ventures", logo: "/brand/partners/inflection-point-ventures.png", w: 136, h: 109 },
  { name: "100X.VC", logo: "/brand/partners/100x-vc.png", w: 343, h: 117 },
  { name: "Antler", logo: "/brand/partners/antler.png", w: 354, h: 86 },
  { name: "Axilor", logo: "/brand/partners/axilor.png", w: 161, h: 38 },
  { name: "FAAD Network", logo: "/brand/partners/faad-network.png", w: 117, h: 78 },
  { name: "FibonacciX", logo: "/brand/partners/fibonaccix.png", w: 424, h: 101 },
  { name: "Fluid Ventures", logo: "/brand/partners/fluid-ventures.png", w: 548, h: 67 },
  { name: "KAE Capital", logo: "/brand/partners/kae-capital.png", w: 159, h: 160 },
  { name: "LaunchX", logo: "/brand/partners/launchx.png", w: 466, h: 113 },
  { name: "LetsVenture", logo: "/brand/partners/letsventure.png", w: 360, h: 63 },
  { name: "WestBridge", logo: "/brand/partners/westbridge.png", w: 224, h: 27 },
  { name: "Amul", logo: "/brand/partners/amul.png", w: 188, h: 73 },
  { name: "Jaguar", logo: "/brand/partners/jaguar.png", w: 348, h: 157 },
  { name: "redBus", logo: "/brand/partners/redbus.png", w: 211, h: 111 },
  { name: "ICICI Bank", logo: "/brand/partners/icici-bank.png", w: 129, h: 119 },
  { name: "Bank of Baroda", logo: "/brand/partners/bank-of-baroda.png", w: 218, h: 142 },
  { name: "GeeksforGeeks", logo: "/brand/partners/geeksforgeeks.png", w: 200, h: 102 },
  { name: "Unstop", logo: "/brand/partners/unstop.png", w: 179, h: 71 },
];
