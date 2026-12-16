/* =====================================================================================
   ICL profile data, used by person.html (each team member's profile page).

   Everything else on a profile is read from index.html automatically:
     - name, role, photo and social links  -> the person's card in "Our Team" / "Alumni"
     - papers                              -> the Publications list (matched by author name)
     - videos                              -> the Videos section (matched by the "By ..." line)
     - recent news                         -> the Recent News list (matched by name)
   So adding a paper, a video or a news line on index.html updates every profile by itself.

   This file adds what index.html does not have:
     people   -> optional bio and extra spellings of a name, keyed by the person's id
                 (the id is the photo file name without .jpg, e.g. img/team/azizul-haque.jpg -> "azizul-haque")
     projects -> research projects; members are everyone who authored one of the project's papers,
                 plus anyone listed in the project's optional "people" (for projects with no paper yet)
     talks    -> talks and poster presentations, with who presented them
   ===================================================================================== */
window.ICL_DATA = {

	people: {
		'jonggi-hong': {
			aliases: ['Jonggi Hong', 'Dr. Hong'],
			bio: 'Jonggi Hong is an Assistant Professor in the Department of Computer Science at Stevens Institute of Technology, where he directs the Interactive Computing Lab. His research lies at the intersection of human-computer interaction, machine learning, and accessibility. Before joining Stevens, he was a postdoctoral researcher at the Smith-Kettlewell Eye Research Institute with Dr. James Coughlan. He received his Ph.D. in Computer Science from the University of Maryland, College Park in 2021, and his bachelor’s and master’s degrees in Computer Science from KAIST.'
		},
		'azizul-haque': {
			aliases: ['Azizul Hoque'],
			bio: 'I’m a Ph.D. student in Computer Science at Stevens Institute of Technology, starting in January 2027 after my M.Eng. in Applied Artificial Intelligence, and a Research Assistant in the Interactive Computing Lab. My research asks how AI can give blind and low-vision people access to information that is usually only visual, and I take that question from study design all the way to a system people can use. My main project, ASPIRE, sits quietly in a live talk: it detects each slide change, speaks a short description at a natural pause, and catches the listener back up to live by trimming long silences and filler words. My work on delay-buffered editing received a Best Paper Honorable Mention at ACM DIS 2026, and ASPIRE was presented at ACM ASSETS 2026. I also built CrossingTime, a free app that lets blind and low-vision students practice feeling their crossing time away from the street, before they judge real traffic at an uncontrolled crossing. It grew from an idea by orientation and mobility specialist Cynthia Lashinsky, is now on the App Store and at crossingtime.app, and was presented at SOMA/SWOMA 2026 in New Orleans.'
		},
		'nicholas-russo': { aliases: ['Nicholas Michael Russo'] }
	},

	/* papers: the ids of the publications (the id="pub-..." on each row in index.html, without "pub-").
	   image: a card image in img/projects/ (640 x 400 px). link: where the card goes (usually the main paper).
	   people: optional ids of members to show the project for, when it has no paper yet.
	   about: the longer description on the project's own page (projects/<id>/).
	   links: optional buttons on the project page, e.g. [{ label: 'Website', url: 'https://...' }].
	   collaborators: optional names of partners outside the lab who are not paper authors.
	   A project whose years end in "Present" is listed as current; the rest are past projects. */
	projects: [
		{ id: 'aspire', title: 'ASPIRE: Accessible Slide Presentations', years: '2025 – Present', image: 'img/projects/aspire.jpg',
		  summary: 'Real-time editing that makes live slide presentations accessible to blind and low-vision audiences.',
		  about: "Live slide presentations are hard to follow for blind and low-vision audiences: the speaker is audible, but slide titles, figures, and diagrams are not. ASPIRE adds a short delay to a live talk so it can describe each new slide at a natural pause, then catches listeners back up by trimming long silences and filler words; listeners simply open a link on their own phone. The work started with a Wizard-of-Oz study (ASSETS 2025), received a Best Paper Honorable Mention at DIS 2026, was shown as a live system at ASSETS 2026, and the team completed the NSF I-Corps program.",
		  links: [{ label: 'Project website', url: 'https://azizulhaque.me/aspire/' }],
		  papers: ['haque2026aspire', 'haque2026delay', 'haque2025slides'], link: 'https://doi.org/10.1145/3800645.3812965' },
		{ id: 'crossingtime', title: 'CrossingTime: Feeling Time at Street Crossings', years: '2026 – Present', image: 'img/projects/crossingtime.jpg',
		  summary: 'A free, accessible app that lets blind and low-vision travelers practice feeling their crossing time for uncontrolled street crossings, built with orientation and mobility specialists.',
		  about: "CrossingTime is a free app that lets blind and low-vision travelers practice feeling their crossing time, so they can better judge when it is safe to cross at uncontrolled street crossings. We are building it with orientation and mobility specialists. Dr. Hong introduced it in the talk Feeling Time at SOMA/SWOMA 2026, with a live demo, and it is available on the App Store.",
		  links: [{ label: 'Website', url: 'https://crossingtime.app/' }, { label: 'App Store', url: 'https://apps.apple.com/app/id6819928642' }], collaborators: ['Cynthia Lashinsky, COMS'],
		  people: ['azizul-haque', 'jonggi-hong'], papers: [], link: 'https://crossingtime.app/' },
		{ id: 'om-knowledge-graph', title: 'Knowledge Graph for Orientation & Mobility Instruction', years: '2026 – Present', image: 'img/projects/om-knowledge-graph.jpg',
		  summary: 'A knowledge graph of how orientation and mobility specialists guide blind and low-vision travelers, with the University of Minnesota.',
		  about: "Orientation and mobility (O&M) training helps blind and low-vision people travel safely and independently, but one-on-one instruction with a specialist is hard to scale. From interviews with 10 blind and low-vision adults and 10 O&M specialists, this project builds a knowledge graph that connects learners’ needs, travel situations, environmental cues, and specialists’ teaching strategies, as a foundation for wearable systems that could support independent practice. The first paper received the Best Paper Award at SpatialConnect ’26 (ACM SIGSPATIAL 2026).",
		  papers: ['aranas2026guidance'], link: 'https://doi.org/10.1145/3849741.3856142' },
		{ id: 'iffa', title: 'Smart-Glasses Form-Filling Assistant', years: '2025 – Present', image: 'img/projects/iffa.jpg',
		  summary: 'A smart-glasses assistant that guides blind users through reading and filling out paper forms.',
		  about: "Filling out paper forms is a major barrier for people who are blind or have low vision, because it depends on reading prompts and writing in exact places. The Interactive Form Filling Assistant runs on smart glasses: it detects the form, reads aloud the line the user points to, and guides their pen to the right field with audio. A companion experience report reflects on building its computer vision components as a blind researcher.",
		  papers: ['khan2026debugging', 'khan2025formfilling'], link: 'https://doi.org/10.1145/3663547.3759722' },
		{ id: 'conversational-ai', title: 'Trust and Emotion in Conversational AI', years: '2025 – Present', image: 'img/projects/conversational-ai.jpg',
		  summary: 'How people check chatbot answers, and what kind of emotional support they want from AI.',
		  about: "As chatbots powered by large language models become everyday sources of information and support, this project studies how people actually use them: how well people check chatbot answers in high-stakes areas such as health, and what emotional tone people want from a chatbot across everyday situations.",
		  papers: ['huang2026emotional', 'huang2025validation'], link: 'https://doi.org/10.54941/ahfe1006707' },
		{ id: 'catalablocks', title: 'CatalaBlocks', years: '2025 – 2026', image: 'img/projects/catalablocks.jpg',
		  summary: 'A block-based visual tool that helps legal professionals turn laws into code.',
		  about: "Catala is a programming language that turns statutory law into code a computer can run. CatalaBlocks represents Catala as on-screen blocks so legal professionals without programming experience can work with it. In a study with 10 legal professionals, participants using blocks finished tasks faster, wrote more accurate code, and felt more confident than with text-based Catala. The project began as a Stevens HCI course project and was featured in the Fall 2026 Stevens Indicator.",
		  papers: ['russo2026catalablocks'], link: 'https://doi.org/10.1145/3800645.3813091' },
		{ id: 'customsight', title: 'CustomSight', years: '2025', image: 'img/projects/customsight.jpg',
		  summary: 'LLM-powered visual assistance with goal-directed dynamic filters, with the University of Virginia.',
		  about: "LLM-powered visual assistants let blind users ask questions about their surroundings, but good answers depend on capturing the right picture. CustomSight turns what the user is looking for into a goal-directed dynamic filter that guides camera framing and returns a targeted answer. A collaboration with the University of Virginia.",
		  papers: ['rahman2025customsight'], link: 'https://doi.org/10.1145/3746058.3758401' },
		{ id: 'typing-haptically', title: 'Typing Haptically', years: '2025', image: 'img/projects/typing-haptically.jpg',
		  summary: 'Non-auditory smartphone text entry with haptic feedback, with KAIST.',
		  about: "Blind and low-vision people usually rely on audio to type on a smartphone, which fails in noisy, private, or social settings. TypeHap lets them type using only touch: distinct vibrations on both sides of the phone and a tactile overlay help them tell rows and letters apart. A collaboration with KAIST.",
		  papers: ['yim2025haptic'], link: 'https://doi.org/10.1145/3746059.3747801' },
		{ id: 'vr-training', title: 'VR Training for Blind Navigation', years: '2023 – 2024', image: 'img/projects/vr-training.jpg',
		  summary: 'Virtual-reality practice that helps blind users aim a phone camera for navigation apps.',
		  about: "Smartphone apps for navigation and recognition need users to aim the camera precisely, which is hard without sight. This project trains blind and low-vision users to aim a phone camera, for example at a walk light, and compares virtual-reality exploration with verbal instructions.",
		  papers: ['hong2024walklight', 'hong2023vr'], link: 'https://doi.org/10.1145/3677846.3677849' },
		{ id: 'teachable', title: 'Teachable Object Recognizers', years: '2019 – 2024', image: 'img/projects/teachable.jpg',
		  summary: 'Letting blind users personalize object recognizers with their own photos, and recover when recognition fails.',
		  about: "Teachable object recognizers let blind users train a recognizer on photos of their own belongings, but taking and checking good training photos is hard without sight. This line of work studied blind photography for teachable recognizers, how people teach machines, ways for blind users to inspect their own training images, remote studies with smart glasses, and how blind users handle recognition errors.",
		  papers: ['hong2024errors', 'hong2022teachable', 'lee2022lab', 'hong2020crowd', 'hong2019crowd', 'lee2019photography'], link: 'https://doi.org/10.1145/3517428.3544824' },
		{ id: 'dementia', title: 'Content Authored by People with Dementia', years: '2021', image: 'img/projects/dementia.jpg',
		  summary: 'How diaries written by people with dementia shape attitudes towards dementia.',
		  about: "Negative attitudes shape everyday life with dementia. This project studied how content written by people with dementia, such as diaries, affects others’ attitudes towards dementia.",
		  papers: ['lazar2021dementia'], link: 'https://doi.org/10.1145/3479542' },
		{ id: 'speech-input', title: 'Non-Visual Speech Input', years: '2018 – 2020', image: 'img/projects/speech-input.jpg',
		  summary: 'Finding and fixing speech recognition errors through audio alone.',
		  about: "Speech is a primary way blind people enter text on their phones, but finding recognition errors by listening alone is hard. This work compared how blind and sighted users review dictated text through audio and designed audio-only ways to spot errors.",
		  papers: ['hong2020speech', 'hong2018speech'], link: 'https://doi.org/10.1145/3382039' },
		{ id: 'wrist-haptics', title: 'Wrist-Based Haptic Guidance', years: '2016 – 2017', image: 'img/projects/wrist-haptics.jpg',
		  summary: 'Haptic wristbands that guide hand movement without vision.',
		  about: "Wrist-worn vibration can guide a person’s hand without vision, for tasks from tracing printed text to learning shapes. These studies measured how precisely wrist-based haptics can convey direction and evaluated them for non-visual target finding and path tracing.",
		  papers: ['hong2017haptic', 'hong2016angular'], link: 'https://doi.org/10.1145/3132525.3132538' },
		{ id: 'aphasia-hmd', title: 'Head-Worn Displays for Aphasia', years: '2016', image: 'img/projects/aphasia-hmd.jpg',
		  summary: 'Comparing a head-worn display with a smartphone for supporting conversation.',
		  about: "Symbol dictionaries help people with aphasia during conversation, but they usually live on a phone and pull attention away from the conversation partner. This study compared a head-worn display with a smartphone for that support.",
		  papers: ['williams2016heads'], link: 'https://doi.org/10.1145/2982142.2982165' },
		{ id: 'smartwatch-typing', title: 'Smartwatch Text Entry', years: '2015 – 2016', image: 'img/projects/smartwatch-typing.jpg',
		  summary: 'Soft keyboards for wristwatch-sized touchscreens.',
		  about: "Typing on a smartwatch is hard on such a small screen. SplitBoard splits a QWERTY keyboard into halves the user flicks between, and a follow-up study compared three QWERTY keyboards for smartwatches.",
		  papers: ['hong2016keyboards', 'hong2015splitboard'], link: 'https://doi.org/10.1145/2702123.2702273' },
		{ id: 'touchroller', title: 'TouchRoller', years: '2015', image: 'img/projects/touchroller.jpg',
		  summary: 'A touch-sensitive cylindrical input device for interactive TVs.',
		  about: "TouchRoller is a touch-sensitive cylindrical input device that supports both menu navigation and free pointing on smart TVs.",
		  papers: ['hong2015touchroller'], link: 'https://doi.org/10.1093/iwc/iwv006' },
		{ id: 'smart-wristband', title: 'Smart Wristband', years: '2014', image: 'img/projects/smart-wristband.jpg',
		  summary: 'A touch-and-motion tracking wristband for controlling smart glasses.',
		  about: "Smart Wristband is a wearable input device that tracks touch and motion on the wrist to control smart glasses. It received the Best Paper Award at HCI International 2014.",
		  papers: ['ham2014wristband'], link: 'https://doi.org/10.1007/978-3-319-07788-8_11' },
		{ id: 'touchshield', title: 'TouchShield', years: '2013', image: 'img/projects/touchshield.jpg',
		  summary: 'A virtual control for holding a smartphone steady with the thumb.',
		  about: "TouchShield is an on-screen control that lets people hold a smartphone securely while using it with the thumb.",
		  papers: ['hong2013touchshield'], link: 'https://doi.org/10.1145/2468356.2468589' }
	],

	/* Newest first. people: ids of who presented. image: any picture (a gallery thumbnail works well).
	   type: 'Talk' or 'Poster'. Every link is optional. A talk shows on a project page when its paper link is one of
	   the project's papers, or when it names the project with project: '<id>'. */
	talks: [
		{ title: 'Feeling Time: Teaching Students to Feel Time When Assessing Uncontrolled Street Crossings', type: 'Talk',
		  date: 'Dec 2026', event: 'SOMA/SWOMA 2026', location: 'New Orleans, LA', people: ['jonggi-hong', 'azizul-haque'],
		  image: 'img/projects/crossingtime.jpg', project: 'crossingtime',
		  links: { website: 'https://crossingtime.app/' } },
		{ title: 'ASPIRE: Accessible Slide Presentation via Intelligent Real-time Editing', type: 'Poster',
		  date: 'Oct 2026', event: 'ASSETS 2026', location: 'Porto, Portugal', people: ['azizul-haque'],
		  image: 'img/gallery/assets2026/01-thumb.jpg',
		  links: { paper: 'https://doi.org/10.1145/3797867.3841220', photos: 'gallery/assets2026/' } },
		{ title: 'Debugging Computer Vision as a Blind Researcher', type: 'Talk',
		  date: 'Oct 2026', event: 'ASSETS 2026', location: 'Porto, Portugal', people: ['rifat-rahman-khan'],
		  image: 'img/projects/iffa.jpg',
		  links: { paper: 'https://doi.org/10.1145/3797867.3832769' } },
		{ title: 'Enhancing Slide Presentation Accessibility for Blind and Low-Vision Audiences Through Delay-Buffered Editing', type: 'Talk',
		  date: 'Jun 2026', event: 'DIS 2026', location: 'Singapore', people: ['azizul-haque'],
		  image: 'img/gallery/dis2026/01-thumb.jpg',
		  links: { paper: 'https://doi.org/10.1145/3800645.3812965', video: 'https://www.youtube.com/watch?v=SXUrY8i6TEc', photos: 'gallery/dis2026/' } },
		{ title: 'CatalaBlocks: A Block-Based Visual Tool for Programming the Law', type: 'Talk',
		  date: 'Jun 2026', event: 'DIS 2026', location: 'Singapore', people: ['nicholas-russo'],
		  image: 'img/gallery/dis2026/03-thumb.jpg',
		  links: { paper: 'https://doi.org/10.1145/3800645.3813091', photos: 'gallery/dis2026/' } },
		{ title: 'Accessible Slide Presentation via Intelligent Real-time Editing: Insights from a Wizard-of-Oz Study', type: 'Poster',
		  date: 'Oct 2025', event: 'ASSETS 2025', location: 'Denver, CO', people: ['azizul-haque'],
		  image: 'img/gallery/assets2025/01-thumb.jpg',
		  links: { paper: 'https://doi.org/10.1145/3663547.3759719', photos: 'gallery/assets2025/' } },
		{ title: 'Exploring User Behavior and Validation Proficiency in Assessing Responses from a Conversational Agent', type: 'Talk',
		  date: 'Aug 2025', event: 'IHIET 2025', location: '', people: ['jiayin-huang'],
		  image: 'img/projects/conversational-ai.jpg',
		  links: { paper: 'https://doi.org/10.54941/ahfe1006707' } },
		{ title: 'Understanding How Blind Users Handle Object Recognition Errors: Strategies and Challenges', type: 'Talk',
		  date: 'Oct 2024', event: 'ASSETS 2024', location: 'St. John’s, Canada', people: ['jonggi-hong'],
		  image: 'img/projects/teachable.jpg',
		  links: { paper: 'https://doi.org/10.1145/3663548.3675635' } }
	]
};
