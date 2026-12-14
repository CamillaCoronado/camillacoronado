/* Popup */
function myFunction() {
    var popup = document.getElementById("popup");
    popup.classList.toggle("show");
}

/* Tabs on my work page */
function openProject(evt, projName) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    document.getElementById(projName).style.display = "inline-block";
    evt.currentTarget.className += " active";
    // start each project at the top; phones can scroll the page as well as the project
    document.querySelector('.content').scrollTop = 0;
    window.scrollTo(0, 0);
    dimMoon();
}

/* Dim the moon while project text is in front of it, so the text stays readable */
function dimMoon() {
	const moon = document.querySelector('.moon');
	const view = document.querySelector('.content').getBoundingClientRect();
	const circle = moon.getBoundingClientRect();
	const radius = circle.width / 2;
	const x = circle.left + radius;
	const y = circle.top + radius;
	
	const covered = [...document.querySelectorAll('.project-info h3, .desc, .summary')].some(el => {
		const range = document.createRange();
		range.selectNodeContents(el);
		const text = range.getBoundingClientRect();
		// only the part that is scrolled into view counts
		const top = Math.max(text.top, view.top);
		const bottom = Math.min(text.bottom, view.bottom);
		if (!text.width || top >= bottom) return false;
		
		const nearestX = Math.max(text.left, Math.min(x, text.right));
		const nearestY = Math.max(top, Math.min(y, bottom));
		return Math.hypot(nearestX - x, nearestY - y) < radius;
	});
	
	moon.classList.toggle('dim', covered);
}

function createStars() {
  const starsContainer = document.createElement('div');
  starsContainer.className = 'stars-container';
  
  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    
    const size = Math.random() * 3 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    
    starsContainer.appendChild(star);
  }
  
  document.body.appendChild(starsContainer);
}

function setActiveWedge(section) {
  document.querySelectorAll('.nav-wedge').forEach(wedge => {
    wedge.classList.remove('active');
  });
  
  if (section === 'home') {
    document.querySelector('.nav-home-wedge').classList.add('active');
  } else if (section === 'about') {
    document.querySelector('.nav-about-wedge').classList.add('active');
  } else if (section === 'work') {
    document.querySelector('.nav-work-wedge').classList.add('active');
  }
}

document.addEventListener('DOMContentLoaded', () => {
	createStars();
	
	const homeSection = document.querySelector('.right-section.home');
	const aboutSection = document.querySelector('.right-section.about');
	const workSection = document.querySelector('.right-section.work');
	const sun = document.querySelector('.sun');
	const cloud = document.querySelector('.cloud-container');
	const heroText = document.querySelector('.hero-text');

	const homeWedge = document.querySelector('.nav-home-wedge');
	const aboutWedge = document.querySelector('.nav-about-wedge');
	const workWedge = document.querySelector('.nav-work-wedge');
	
	if (homeWedge) {
		homeWedge.addEventListener('click', () => {
			document.querySelector('.label-home').click();
		});
	}
	
	if (aboutWedge) {
		aboutWedge.addEventListener('click', () => {
			document.querySelector('.label-about').click();
		});
	}
	
	if (workWedge) {
		workWedge.addEventListener('click', () => {
			document.querySelector('.label-work').click();
		});
	}
	
	// get all nav links
	const homeLinks = document.querySelectorAll('.nav-label.label-home, .mobile-nav .links a:nth-child(1)');
	const aboutLinks = document.querySelectorAll('.nav-label.label-about, .mobile-nav .links a:nth-child(2)');
	const workLinks = document.querySelectorAll('.nav-label.label-work, .mobile-nav .links a:nth-child(3)');
	
	function showHome(e) {
		if (e) e.preventDefault();
		
		homeSection.style.display = 'flex';
		aboutSection.style.display = 'none';
		workSection.style.display = 'none';
		sun.style.display = 'block';
		cloud.style.display = 'none';
		
		const stars = document.querySelector('.stars-container');
		const moon = document.querySelector('.moon');
		if (stars) stars.style.display = 'none';
		if (moon) moon.style.display = 'none';
		
		heroText.innerHTML = `
			<h1>Hi there.</h1>
			<h1>I'm Camilla</h1>
		`;
		
		document.querySelector('.home-bg').style.opacity = '1';
        setTimeout(() => {
            document.querySelector('.about-bg').style.opacity = '0';
            document.querySelector('.work-bg').style.opacity = '0';
        }, 50);
		document.getElementById('menu-toggle').checked = false;
        setActiveWedge('home');
	}
	
	function showAbout(e) {
		if (e) e.preventDefault();
		
		homeSection.style.display = 'none';
		aboutSection.style.display = 'flex';
		workSection.style.display = 'none';
		sun.style.display = 'none';
		cloud.style.display = 'block';
		
		const stars = document.querySelector('.stars-container');
		const moon = document.querySelector('.moon');
		if (stars) stars.style.display = 'none';
		if (moon) moon.style.display = 'none';
		
		heroText.innerHTML = `<h1>About</h1>`;
		
        document.querySelector('.about-bg').style.opacity = '1';
        setTimeout(() => {
            document.querySelector('.home-bg').style.opacity = '0';
            document.querySelector('.work-bg').style.opacity = '0';
        }, 50);
		document.getElementById('menu-toggle').checked = false;
        setActiveWedge('about');
	}
	
	function showWork(e) {
		if (e) e.preventDefault();
		
		homeSection.style.display = 'none';
		aboutSection.style.display = 'none';
		workSection.style.display = 'flex';
		sun.style.display = 'none';
		cloud.style.display = 'none';
		
		const stars = document.querySelector('.stars-container');
		const moon = document.querySelector('.moon');
		if (stars) stars.style.display = 'block';
		if (moon) moon.style.display = 'block';
		
		heroText.innerHTML = `<h1>My Work</h1>`;
		
		document.querySelector('.work-bg').style.opacity = '1';
        setTimeout(() => {
            document.querySelector('.home-bg').style.opacity = '0';
            document.querySelector('.about-bg').style.opacity = '0';
        }, 50);
		document.getElementById('menu-toggle').checked = false;
		
		// click default tab if it exists
		const defaultTab = document.getElementById("defaultOpen");
		if (defaultTab) defaultTab.click();
        setActiveWedge('work');
	}
	
	// attach click handlers
	homeLinks.forEach(link => link.addEventListener('click', (e) => showHome(e)));
	aboutLinks.forEach(link => link.addEventListener('click', (e) => showAbout(e)));
	workLinks.forEach(link => link.addEventListener('click', (e) => showWork(e)));
	
	// nav label hover effects (only for desktop nav wheel)
	document.querySelectorAll('.nav-label').forEach(label => {
		label.addEventListener('mouseenter', function() {
			const section = document.querySelector('.section-' + this.classList[1]);
			if (section) section.style.opacity = '1';
		});
		label.addEventListener('mouseleave', function() {
			const section = document.querySelector('.section-' + this.classList[1]);
			if (section) section.style.opacity = '0';
		});
	});
	
	// keep the moon readable behind text as things move
	document.querySelector('.content').addEventListener('scroll', dimMoon);
	workSection.addEventListener('animationend', dimMoon);
	window.addEventListener('resize', dimMoon);
	
	// default state
	showHome();
    document.querySelector('.sun').classList.add('risen');
});