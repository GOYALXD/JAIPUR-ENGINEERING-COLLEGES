// Mascot dialogues for each section
const mascotDialogues = {
  home: [
    "Hi there! Ready to discover Jaipur's best engineering colleges?",
    "Click 'Explore Colleges' and let the adventure begin!",
    "Fun fact: Jaipur is known as the Pink City!",
    "I'm your friendly guide. Ask me anything!"
  ],
  colleges: [
    "Here are Jaipur's top colleges. Which one will you choose?",
    "Type in the search bar to find your perfect college!",
    "Click any college to visit its official website.",
    "So many options! Need help? Just ask."
  ],
  help: [
    "Need help? I'm always here for you!",
    "Type in the search bar or email us for more info.",
    "Exploring is easy and fun with me around!"
  ],
  signin: [
    "Sign in to get started on your journey!",
    "Your information is safe and secure.",
    "Tip: Passwords must be at least 5 characters."
  ]
};

function setMascotDialogue(section) {
  const dialogueArr = mascotDialogues[section] || ["Welcome!"];
  const dialogue = dialogueArr[Math.floor(Math.random() * dialogueArr.length)];
  const bubble = document.getElementById('mascot-bubble');
  const span = document.getElementById('mascot-dialogue');
  if (bubble && span) {
    bubble.classList.remove('bubble-animate');
    void bubble.offsetWidth; // trigger reflow for animation
    span.textContent = '';
    // Typewriter effect
    let i = 0;
    function type() {
      if (i < dialogue.length) {
        span.textContent += dialogue.charAt(i);
        i++;
        setTimeout(type, 28);
      }
    }
    type();
    bubble.classList.add('bubble-animate');
  }
}

// Add bubble-animate keyframes
const style = document.createElement('style');
style.innerHTML = `
  .bubble-animate { animation: bubblePop 0.7s; }
  @keyframes bubblePop {
    0% { transform: scale(0.7); opacity: 0.5; }
    60% { transform: scale(1.1); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }
`;
document.head.appendChild(style);
// Sign-in logic: allow any email, password must be at least 5 chars and match confirm password
document.addEventListener('DOMContentLoaded', function() {
  // Collapsible Navbar
  const navToggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.menu');
  navToggle && navToggle.addEventListener('click', () => {
    menu.classList.toggle('collapsed');
  });

  // Section navigation
  const navLinks = document.querySelectorAll('.nav-link');
  const heroSection = document.getElementById('home');
  const collegesSection = document.getElementById('colleges-section');
  const helpSection = document.getElementById('help');
  const signinSection = document.getElementById('signin');
  const searchInputMain = document.getElementById('searchInputMain');
  const searchInputNav = document.getElementById('searchInput');

  function showSection(section) {
    heroSection.style.display = 'none';
    collegesSection.style.display = 'none';
    helpSection.style.display = 'none';
    signinSection.style.display = 'none';
    if (section === 'home') heroSection.style.display = 'flex';
    if (section === 'colleges') collegesSection.style.display = 'block';
    if (section === 'help') helpSection.style.display = 'block';
    if (section === 'signin') signinSection.style.display = 'block';
    // Show search only in colleges section
    if (searchInputMain) searchInputMain.style.display = (section === 'colleges') ? 'block' : 'none';
    if (searchInputNav) searchInputNav.style.display = 'none';
    setMascotDialogue(section);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = link.getAttribute('href').replace('#', '');
      showSection(target);
      // Collapse menu on mobile after click
      if (window.innerWidth < 900 && menu.classList.contains('collapsed') === false) {
        menu.classList.add('collapsed');
      }
    });
  });

  // Hero CTA button
  const exploreBtn = document.getElementById('exploreBtn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      showSection('colleges');
    });
  }

  // Show home by default
  showSection('home');
  setMascotDialogue('home');

  // Sign-in logic
  const signinForm = document.getElementById('signinForm');
  if (signinForm) {
    signinForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      if (password.length < 5) {
        alert('Password must be at least 5 characters.');
        return;
      }
      if (password !== confirmPassword) {
        alert('Passwords do not match.');
        return;
      }
      alert('Welcome, ' + email + '! Sign-in successful.');
      signinSection.style.display = 'none';
      showSection('home');
    });
  }

  // College search and display
  const colleges = [
    { name: "Malaviya National Institute of Technology (MNIT)", url: "https://www.mnit.ac.in/" },
    { name: "JECRC University", url: "https://jecrcuniversity.edu.in/" },
    { name: "Poornima College of Engineering", url: "https://www.poornima.org/" },
    { name: "Manipal University Jaipur", url: "https://jaipur.manipal.edu/" },
    { name: "SKIT Jaipur", url: "https://www.skit.ac.in/" },
    { name: "LNMIIT Jaipur", url: "https://www.lnmiit.ac.in/" },
    { name: "Arya College of Engineering", url: "https://www.aryacollege.in/" },
    { name: "Amity University Jaipur", url: "https://www.amity.edu/jaipur/" },
    { name: "JECRC Foundation", url: "https://jecrcfoundation.com/" },
    { name: "Swami Keshvanand Institute of Technology", url: "https://www.skit.ac.in/" },
    { name: "Jaipur Engineering College", url: "https://jecjpr.com/" },
    { name: "Global Institute of Technology", url: "https://www.gitjaipur.com/" },
    { name: "Rajasthan Institute of Engineering & Technology", url: "https://www.rietjaipur.org/" },
    { name: "Apex Institute of Engineering & Technology", url: "https://www.apexedu.org/" },
    { name: "Yagyavalkya Institute of Technology", url: "https://www.yitjpr.com/" },
    { name: "Stani Memorial College of Engineering & Technology", url: "https://www.smcet.in/" },
    { name: "Maharishi Arvind Institute of Engineering & Technology", url: "https://www.maietjaipur.com/" },
    { name: "Biyani Institute of Science & Management", url: "https://www.biyanicolleges.org/" },
    { name: "BMIT Jaipur", url: "https://www.bmitjaipur.org/" },
    { name: "JaganNath Gupta Institute of Engineering & Technology", url: "https://www.jietjaipur.com/" },
    { name: "Shankara Institute of Technology", url: "https://www.sitjaipur.ac.in/" },
    { name: "Suresh Gyan Vihar University", url: "https://www.gyanvihar.org/" },
    { name: "University of Engineering & Management", url: "https://www.uem.edu.in/uem-jaipur/" },
    { name: "Vivekananda Institute of Technology", url: "https://vitj.ac.in/" },
    { name: "Kautilya Institute of Technology & Engineering", url: "https://www.kautilya.net/" },
    { name: "Regional College for Education Research & Technology", url: "https://www.rcert.ac.in/" },
    { name: "Sri Balaji College of Engineering & Technology", url: "https://www.sbss.ac.in/" },
    { name: "Maharaja College", url: "https://www.uniraj.ac.in/maharajacollege/" },
    { name: "Government Engineering College Bikaner", url: "https://www.ecb.ac.in/" },
    { name: "Government Engineering College Ajmer", url: "https://www.ecajmer.ac.in/" },
    { name: "Government Engineering College Bharatpur", url: "https://www.ecbharatpur.ac.in/" },
    { name: "Government Engineering College Jhalawar", url: "https://www.gecjhalawar.org/" },
    { name: "Government Engineering College Banswara", url: "https://www.gecbanswara.ac.in/" },
    { name: "Government Engineering College Baran", url: "https://www.gecbaran.ac.in/" },
    { name: "Government Engineering College Dungarpur", url: "https://www.gecdungarpur.ac.in/" },
    { name: "Government Engineering College Karauli", url: "https://www.geckarauli.ac.in/" },
    { name: "Government Engineering College Jalore", url: "https://www.gecjalore.ac.in/" },
    { name: "Government Engineering College Sirohi", url: "https://www.gecsirohi.ac.in/" },
    { name: "Government Engineering College Churu", url: "https://www.gecchuru.ac.in/" },
    { name: "Government Engineering College Dholpur", url: "https://www.gecdholpur.ac.in/" },
    { name: "Government Engineering College Nagaur", url: "https://www.gecnagaur.ac.in/" },
    { name: "Government Engineering College Sawai Madhopur", url: "https://www.gecsawaimadhopur.ac.in/" },
    { name: "Government Engineering College Tonk", url: "https://www.gectonk.ac.in/" },
    { name: "Government Engineering College Alwar", url: "https://www.gecalwar.ac.in/" },
    { name: "Government Engineering College Jodhpur", url: "https://www.gecjodhpur.ac.in/" },
    { name: "Government Engineering College Udaipur", url: "https://www.gecudaipur.ac.in/" },
    { name: "Government Engineering College Kota", url: "https://www.geckota.ac.in/" },
    { name: "Government Engineering College Sikar", url: "https://www.gecsikar.ac.in/" },
    { name: "Government Engineering College Hanumangarh", url: "https://www.gechanumangarh.ac.in/" },
    { name: "Government Engineering College Jhunjhunu", url: "https://www.gecjhunjhunu.ac.in/" },
    { name: "Government Engineering College Pratapgarh", url: "https://www.gecpratapgarh.ac.in/" }
  ];

  const collegeSection = document.getElementById("colleges");
  function displayColleges(filter = "") {
    if (!collegeSection) return;
    collegeSection.innerHTML = "";
    colleges
      .filter(college =>
        college.name.toLowerCase().includes(filter.toLowerCase())
      )
      .forEach(college => {
        const card = document.createElement("div");
        card.className = "college-card";
        card.innerHTML = `
          <h3>${college.name}</h3>
          <a href="${college.url}" target="_blank">Visit Website</a>
        `;
        collegeSection.appendChild(card);
      });
  }

  if (searchInputMain) {
    searchInputMain.addEventListener("input", e => {
      displayColleges(e.target.value);
    });
  }

  // Show all colleges when entering the section
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const target = link.getAttribute('href').replace('#', '');
      if (target === 'colleges') displayColleges();
    });
  });
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      displayColleges();
    });
  }
});
const colleges = [
  { name: "Malaviya National Institute of Technology (MNIT)", url: "https://www.mnit.ac.in/" },
  { name: "JECRC University", url: "https://jecrcuniversity.edu.in/" },
  { name: "Poornima College of Engineering", url: "https://www.poornima.org/" },
  { name: "Manipal University Jaipur", url: "https://jaipur.manipal.edu/" },
  { name: "SKIT Jaipur", url: "https://www.skit.ac.in/" },
  { name: "LNMIIT Jaipur", url: "https://www.lnmiit.ac.in/" },
  { name: "Arya College of Engineering", url: "https://www.aryacollege.in/" },
  { name: "Amity University Jaipur", url: "https://www.amity.edu/jaipur/" },
  { name: "JECRC Foundation", url: "https://jecrcfoundation.com/" },
  { name: "Swami Keshvanand Institute of Technology", url: "https://www.skit.ac.in/" },
  { name: "Jaipur Engineering College", url: "https://jecjpr.com/" },
  { name: "Global Institute of Technology", url: "https://www.gitjaipur.com/" },
  { name: "Rajasthan Institute of Engineering & Technology", url: "https://www.rietjaipur.org/" },
  { name: "Apex Institute of Engineering & Technology", url: "https://www.apexedu.org/" },
  { name: "Yagyavalkya Institute of Technology", url: "https://www.yitjpr.com/" },
  { name: "Stani Memorial College of Engineering & Technology", url: "https://www.smcet.in/" },
  { name: "Maharishi Arvind Institute of Engineering & Technology", url: "https://www.maietjaipur.com/" },
  { name: "Biyani Institute of Science & Management", url: "https://www.biyanicolleges.org/" },
  { name: "BMIT Jaipur", url: "https://www.bmitjaipur.org/" },
  { name: "JaganNath Gupta Institute of Engineering & Technology", url: "https://www.jietjaipur.com/" },
  { name: "Shankara Institute of Technology", url: "https://www.sitjaipur.ac.in/" },
  { name: "Suresh Gyan Vihar University", url: "https://www.gyanvihar.org/" },
  { name: "University of Engineering & Management", url: "https://www.uem.edu.in/uem-jaipur/" },
  { name: "Vivekananda Institute of Technology", url: "https://vitj.ac.in/" },
  { name: "Kautilya Institute of Technology & Engineering", url: "https://www.kautilya.net/" },
  { name: "Regional College for Education Research & Technology", url: "https://www.rcert.ac.in/" },
  { name: "Sri Balaji College of Engineering & Technology", url: "https://www.sbss.ac.in/" },
  { name: "Maharaja College", url: "https://www.uniraj.ac.in/maharajacollege/" },
  { name: "Government Engineering College Bikaner", url: "https://www.ecb.ac.in/" },
  { name: "Government Engineering College Ajmer", url: "https://www.ecajmer.ac.in/" },
  { name: "Government Engineering College Bharatpur", url: "https://www.ecbharatpur.ac.in/" },
  { name: "Government Engineering College Jhalawar", url: "https://www.gecjhalawar.org/" },
  { name: "Government Engineering College Banswara", url: "https://www.gecbanswara.ac.in/" },
  { name: "Government Engineering College Baran", url: "https://www.gecbaran.ac.in/" },
  { name: "Government Engineering College Dungarpur", url: "https://www.gecdungarpur.ac.in/" },
  { name: "Government Engineering College Karauli", url: "https://www.geckarauli.ac.in/" },
  { name: "Government Engineering College Jalore", url: "https://www.gecjalore.ac.in/" },
  { name: "Government Engineering College Sirohi", url: "https://www.gecsirohi.ac.in/" },
  { name: "Government Engineering College Churu", url: "https://www.gecchuru.ac.in/" },
  { name: "Government Engineering College Dholpur", url: "https://www.gecdholpur.ac.in/" },
  { name: "Government Engineering College Nagaur", url: "https://www.gecnagaur.ac.in/" },
  { name: "Government Engineering College Sawai Madhopur", url: "https://www.gecsawaimadhopur.ac.in/" },
  { name: "Government Engineering College Tonk", url: "https://www.gectonk.ac.in/" },
  { name: "Government Engineering College Alwar", url: "https://www.gecalwar.ac.in/" },
  { name: "Government Engineering College Jodhpur", url: "https://www.gecjodhpur.ac.in/" },
  { name: "Government Engineering College Udaipur", url: "https://www.gecudaipur.ac.in/" },
  { name: "Government Engineering College Kota", url: "https://www.geckota.ac.in/" },
  { name: "Government Engineering College Sikar", url: "https://www.gecsikar.ac.in/" },
  { name: "Government Engineering College Hanumangarh", url: "https://www.gechanumangarh.ac.in/" },
  { name: "Government Engineering College Jhunjhunu", url: "https://www.gecjhunjhunu.ac.in/" },
  { name: "Government Engineering College Pratapgarh", url: "https://www.gecpratapgarh.ac.in/" }
];

window.addEventListener("DOMContentLoaded", () => {
  const collegeSection = document.getElementById("colleges");
  const searchInput = document.getElementById("searchInput");
  const helpSection = document.getElementById("help");
  const signinSection = document.getElementById("signin");
  const homeSection = document.getElementById("home");
  const menuLinks = document.querySelectorAll(".menu a");

  function displayColleges(filter = "") {
    if (!collegeSection) return;
    collegeSection.innerHTML = "";
    colleges
      .filter(college =>
        college.name.toLowerCase().includes(filter.toLowerCase())
      )
      .forEach(college => {
        const card = document.createElement("div");
        card.className = "college-card";
        card.innerHTML = `
          <h3>${college.name}</h3>
          <a href="${college.url}" target="_blank">Visit Website</a>
        `;
        collegeSection.appendChild(card);
      });
  }

  if (searchInput) {
    searchInput.addEventListener("input", e => {
      displayColleges(e.target.value);
    });
  }

  // Menu navigation
  if (menuLinks) {
    menuLinks.forEach(link => {
      link.addEventListener("click", e => {
        e.preventDefault();
        const target = link.getAttribute("href").replace('#', '');
        if (homeSection) homeSection.style.display = target === "home" ? "block" : "none";
        if (helpSection) helpSection.style.display = target === "help" ? "block" : "none";
        if (signinSection) signinSection.style.display = target === "signin" ? "block" : "none";
      });
    });
  }

  // Show home by default
  if (homeSection) homeSection.style.display = "block";
  if (helpSection) helpSection.style.display = "none";
  if (signinSection) signinSection.style.display = "none";

  displayColleges();
});
