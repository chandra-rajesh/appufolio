export const avatar = '/avatar.jpg'; // set to null to show the 🤖 emoji instead

const green = 'bg-[#e6ebb5]';
const pink = 'bg-[#ebcce9]';
const blue = 'bg-[#b8e2ee]';

// The first 3 projects are shown on the home page; all of them appear in the archive.
export const projects = [
	{
		name: 'RECON',
		year: '2026',
		subtitle: 'Rotary-screw Explorer for Cross-terrain Observation and Navigation Robot',
		desc: 'I am part of a 4 member team developing this Robot, My contribution was for the mechanical design of Project RECON, which is currently ongoing. I began with hand sketches to explore concepts and define the overall layout. I then developed detailed dimensioned drawings and built the full 3D model in Autodesk Fusion 360, using parametric sketches, component-based assemblies, and joints to check fit and motion. I applied geometric dimensioning and tolerancing (GD&T) so parts fit and function correctly. I also did the 3D-printed prototypes to test form, fit, and function, refining the design with each iteration. The project is still in progress, with electronic integration and automation using ROS-2 planned next.',
		color: green,
		image: "recon.jpeg",
		links: [
			{ label: 'GitHub', href: 'https://github.com/ashwinpshinewrk/Amphibious_robot' },
			//{ label: 'Demo', href: '#' }
		]
	},
	{
		name: 'The Ghats',
		year: '2026',
		subtitle: 'Co-created The Ghats, a game and website for animal conservation and awareness, producing the illustrations in Krita, building the site with SvelteKit, and prototyping in Godot Engine.',
		desc: 'I worked in a team of two to create The Ghats, a game and website built to promote animal conservation and awareness. The idea earned a scholarship to present at the Multispecies India Hackathon (2nd edition) in Bangalore. I created the games illustrations in Krita and built the website using the SvelteKit framework. I also experimented with the Godot Engine for the game itself, exploring how the artwork could be brought into a playable build. The project showed me how art, web development, and game tools can be combined to communicate a message about wildlife.',
		color: pink,
		image: "ghats.png",
		links: [
			{ label: 'GitHub', href: 'https://github.com/ashwinpshinewrk/ghatt' },
			{ label: 'Website', href: 'https://theghats.in' }
		]
	},
	{
		name: 'AmphiBot',
		year: '2025',
		subtitle: 'Screw-Proppeled Remote controlled Amphibious Robot',
		desc: 'I used an ESP32 as the main controller and connected it to the motor drivers that power the rotary screw drive, along with Bluetooth modules for wireless control and communication. I designed the wiring and power distribution, set up the signal connections between the controller, motor drivers, and modules, and tested each subsystem before combining them. Beyond the electronics, I also helped the team with hardware design',
		color: blue,
		image: "amphibot.jpeg",
		links: [
			//{ label: 'GitHub', href: '#' },
			{ label: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/11789411' }
		]
	},
	{
		name: 'Waste Segregation Robot',
		year: '2024',
		subtitle: 'Made a short project to sort dry, wet and metallic waste using ESP-32 and Proximity sensor, Moisture Sensor and IR sensor.',
		desc: 'I built a compact automated waste segregation system that sorts waste into dry, wet, and metallic categories, controlled by an ESP32 microcontroller. The system uses an FC-51 IR sensor to detect when an item is placed in the bin, an LJ12A3-4-Z/BX inductive proximity sensor to identify metallic waste, and a rain water detection sensor module (YL-83, LM393-based) to detect wet waste. When an item is detected, the ESP32 reads the sensors in order: metal first, then wetness, and anything else is classified as dry.',
		color: green,
		image: "smartbin.png",
		links: [{ label: 'GitHub', href: 'https://github.com/chandra-rajesh/Smartbin_project' }]
	},
	{
		name: 'Helmet-Wiper for Useless Projects',
		year: '2024',
		subtitle: 'Built Helmet-Wiper, a Raspberry Pi Pico-based helmet visor wiper that automatically detects rain and wipes it away using a rain sensor and servo motor.',
		desc: 'I built Helmet-Wiper, an automatic visor wiper system for helmets that clears rainwater without the rider having to operate anything manually. The system is controlled by a Raspberry Pi Pico and uses a rain water detection sensor module (YL-83, LM393-based) to sense water on the visor. When rain is detected, the Pico drives a servo motor that sweeps a wiper arm across the visor, and it stops once the visor is dry. I wrote the firmware, wired the circuit, and tuned the sensor threshold and servo sweep angle so the wiper responds reliably without false triggers. The project improves rider safety by keeping visibility clear without taking a hand off the handlebar.',
		color: pink,
		image: "helmet.png",
		links: [{ label: 'GitHub', href: 'https://github.com/chandra-rajesh/Helmet-Wiper' }]
	},

];

export const jobs = [
	{
		year: '2025',
		title: 'Manufacturing Intern',
		org: 'Central Institute of Petrochemicals Engineering and Technology',
		desc: 'I was introduced to using Siemens NX, CoNC, and machining tools such as CNC, Lathe. It was an incredible opportunity for me to learn machining in the industry.'
	},
	{
		year: '2025',
		title: 'Teaching Intern',
		org: 'National Service Scheme - Project Disha, Project Akshayam',
		desc: 'I contributed in teaching several students who did not have enough english classes in school. The subjects were maths and english, I gained valuable skills in this initiative.'
	},
	{
		year: '2024 - present',
		title: 'Founding Team Member',
		org: 'Greyskale Robotics',
		desc: 'It is a team and a community that does projects and helps robotics education becomes accessible to more people. I led projects like the Ghatu KTU, took part in building The Ghatu game and so on with this team.'
	},
	{
		year: '2024',
		title: 'Arduino Internship',
		org: 'GenZee Technologies Pvt Ltd',
		desc: 'This internship led me to understand more and do projects using arduino Uno and other microcontrollers and electronic components.'
	}
];

export const achievements = [
	{ text: '• My team was selected among best 5 teams and received scholarship for the project - The Ghats at the Multi-species Hackathon Kochi, got to present the project at the BLR design Center, Banglore.', year: '2026' },
	{ text: '• Best Innovative Project for Unite at the Starlet Hackathon for women', year: '2025' },
	{ text: '• 2nd Prize for AeroNx Airplane Design Contest in association with Techsortium and IEEE YESS, a National Engineering Student Summit.', year: '2025' },
	{ text: '• Co-Authored the paper "Design and Experimental Evaluation of a Dual-Screw Amphibious Mobile Robot" and which was presented at the 2026 IEEE 5th International Conference on Signal Processing, Informatics, Communication and Energy Systems (SPICES)', year: '2026' },
	{ text: '• I received the Exemplary Volunteer Award by the IEEE Robotics and Automation Society Kerala Chapter for Media Team.', year: '2026' }
];

// src = image path (null = empty frame), caption = text shown on hover
export const scrapbook = [
	{ src: '/scrap1.jpg', caption: 'Presenting The Ghats Project' },
	{ src: '/scrap2.jpg', caption: 'Organising events from IEEE RAS SBC ASIET' },
	{ src: '/scrap3.jpg', caption: 'Project RECON' },
	{ src: '/scrap4.jpg', caption: 'Momento from IEEE RAS KC' }
];

export const links = {
	email: 'chandrarajeshwrk.com',
	linkedin: 'https://www.linkedin.com/in/chandra-rajesh/',
	github: 'https://github.com/chandra-rajesh',
	cv: '/RESUME2026.pdf'
};