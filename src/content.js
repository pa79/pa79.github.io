/* =====================================================================
   WEBSITE CONTENT: this is the ONLY file you need to edit.
   =====================================================================

   HOW TO UPDATE (no coding, no Claude needed):
   1. Go to https://github.com/pa79/pa79.github.io
   2. Open src/content.js and click the pencil icon (Edit).
   3. Change the text, then click "Commit changes".
   4. Wait about 2 minutes. The site rebuilds and publishes by itself.
      (Progress is on the repo's "Actions" tab. A green check = live.)

   RULES THAT KEEP THINGS WORKING
   - Keep text inside quotes: 'like this'.
     If the text itself has an apostrophe, use double quotes: "Florida's".
   - Every item in a list ends with a comma.
   - To add something, copy an existing block { ... }, paste it, edit it.
   - To remove something, delete its whole { ... }, block.
   - If you make a typo, the build fails and the OLD site simply stays
     online. Nothing breaks. Fix the typo and commit again.

   TO REPLACE A CV: upload a new PDF into public/cv/ with the SAME file
   name (Add file > Upload files). Links update automatically.
   ===================================================================== */

export const site = {
  name: 'Prabin Adhikari',
  // Shown at the bottom of the page. Change it when you update the site.
  lastUpdated: 'December 2026',
}

/* ---------- TOP OF PAGE ---------- */
export const profile = {
  badge: 'Ph.D. Candidate, University of Florida',
  // Small highlighted line above your name. Set to '' to hide it.
  jobMarket: 'On the 2026-27 job market for academic and industry roles',
  title: 'Applied Economist and Data Scientist',
  location: 'Gainesville, FL',
  email: 'prabinadhikari@ufl.edu',
  photo: '/profile.jpg',
  bio:
    'I study how people make food and consumption choices, and I measure what changes them. ' +
    'My work combines laboratory and online experiments, large consumer panel data, causal inference, ' +
    'and machine learning to answer policy and business questions in food and agricultural markets.',
  workStatus: 'U.S. permanent resident. No employment sponsorship required.',
  phdExpected: 'Ph.D. expected May 2027',
  // The three numbers on the photo card.
  stats: [
    { num: '3', label: 'Peer-reviewed papers' },
    { num: '8+', label: 'Conference talks' },
    { num: '$10K+', label: 'Awards' },
  ],
}

/* ---------- CV FILES (in public/cv/) ---------- */
export const cvFiles = {
  academic: '/cv/Prabin_Adhikari_Academic_CV.pdf',
  industry: '/cv/Prabin_Adhikari_Industry_Resume.pdf',
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/prabinadhikari1/',
  github: 'https://github.com/pa79',
  scholar: 'https://scholar.google.com/citations?user=ZgdmA64AAAAJ&hl=en&oi=ao',
}

/* ---------- NEWS (newest first; shows the first 6) ---------- */
export const news = [
  { date: 'Fall 2026', text: 'Paper "Enhancing State Marketing Program Effectiveness in Out-of-State Markets" accepted at the Journal of Agricultural and Resource Economics.' },
  { date: 'Fall 2026', text: '"Weather Shocks and Food Choices" submitted to the American Journal of Agricultural Economics (under review).' },
  { date: 'Fall 2026', text: 'Guest lectures in three UF courses, AEB 6817, AEB 5188, and IDS 2935.' },
  { date: 'Jul 2026', text: '2nd Place, USDA-AMS Data Visualization Challenge at the AAEA Annual Meeting, for the U.S. Food Hub Infrastructure Gap Index.' },
  { date: 'Jul 2026', text: 'Presented four papers and moderated four sessions at the AAEA Annual Meeting in Kansas City.' },
  { date: '2026', text: 'Received the A.S. Herlong Scholarship and the AAEA TRUST Scholarship.' },
]

/* ---------- MY STORY ----------
   Each chapter is one stop on the journey, shown in order.
   photos: list of images in public/story/ (leave [] for none).
           Each photo can have a caption, a credit (shown small), and
           fit: 'contain' for logos that should not be cropped.
           Photos from Wikimedia Commons MUST keep their credit line.
   art: a drawn illustration when there is no photo.
        'mountains' (Himalaya and lake), 'fields' (farmland), 'plane' (flight)
*/
export const storyIntro = {
  title: 'From the Foothills of the Himalaya to Florida',
  subtitle: 'A journey of nearly 13,000 kilometers, three degrees, and one constant love for the outdoors.',
  stats: [
    { num: 13000, suffix: '', label: 'Kilometers traveled', format: true },
    { num: 3, suffix: '', label: 'Degrees, three universities' },
    { num: 2, suffix: '', label: 'Countries called home' },
    { num: 90, suffix: "'", label: 'Minutes of soccer, every chance I get' },
  ],
  // Points on the route map, in order of travel.
  route: ['Pokhara, Nepal', 'Athens, Georgia', 'Gainesville, Florida'],
}

export const story = [
  {
    when: 'Where it begins',
    place: 'Pokhara, Nepal',
    title: 'Growing up beneath the Annapurnas',
    text: "I am from Pokhara, a lake city in western Nepal where the Annapurna range fills the northern sky and Machhapuchhre, the Fishtail mountain, is reflected in Phewa Lake. It is home, and it is where my story starts.",
    photos: [
      { src: '/story/pokhara-phewa.jpg', caption: 'Machhapuchhre above Phewa Lake, Pokhara', credit: 'Jean-Marie Hullot, CC BY 2.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Phewa_lake_in_Pokhara_(16093216252).jpg' },
      { src: '/story/pokhara-annapurna.jpg', caption: 'The Annapurna range over Pokhara', credit: 'Hymajoshi, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Tranquility_at_Elevation.jpg' },
    ],
    art: 'mountains',
  },
  {
    when: '2015 to 2019',
    place: 'Agriculture and Forestry University, Nepal',
    title: 'Learning how food is grown',
    text: 'I earned a B.S. in Agriculture on a merit scholarship from Agriculture and Forestry University, with an additional Golden Jubilee Scholarship from the Government of India. My first research paper studied the economics of carp fish farming in Bara, and in my final year I taught farm financial management at a local high school.',
    photos: [
      { src: '/story/afu.jpg', caption: 'Agriculture and Forestry University, Nepal', credit: 'पर्वत सुबेदी, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:%E0%A4%95%E0%A5%83%E0%A4%B7%E0%A4%BF_%E0%A4%A4%E0%A4%A5%E0%A4%BE_%E0%A4%B5%E0%A4%A8_%E0%A4%B5%E0%A4%BF%E0%A4%9C%E0%A5%8D%E0%A4%9E%E0%A4%BE%E0%A4%A8_%E0%A4%B5%E0%A4%BF%E0%A4%B6%E0%A5%8D%E0%A4%B5%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%B2%E0%A4%AF.jpg' },
    ],
    art: 'fields',
  },
  {
    when: '2019 to 2021',
    place: 'Myagdi and across Nepal',
    title: 'Working with farmers and their data',
    text: 'I interned at the Nepal Agricultural Research Council, managed an organic farm, and then served as Agriculture Extension Officer for Annapurna Rural Municipality, advising farmers and turning production and market records into planning decisions. That work showed me how much good evidence matters.',
    photos: [
      { src: '/story/nepal-terraces.jpg', caption: 'Terrace farming in the hills of Nepal', credit: 'Bijay Chaurasia, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Terrace_Farming_in_Nepal_in_Rakathum_VDC-0375.jpg' },
    ],
    art: 'fields',
  },
  {
    when: '2021',
    place: 'Nepal to the United States',
    title: 'A 13,000 kilometer leap',
    text: 'I packed my bags and flew halfway around the world to begin graduate school in the United States, trading the Himalaya for the American South.',
    photos: [],
    art: 'plane',
  },
  {
    when: '2021 to 2023',
    place: 'Athens, Georgia',
    title: "Master's at the University of Georgia",
    text: 'At UGA I earned an M.S. in Agricultural and Applied Economics, studying consumer preferences and market segments for flavored CBD products, and I led weekly Excel labs in agribusiness financial management.',
    photos: [
      { src: '/story/uga-arch.jpg', caption: 'The Arch, University of Georgia', credit: 'JJonahJackalope, CC BY-SA 4.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:The_Arch,_UGA.jpg' },
    ],
    art: '',
  },
  {
    when: '2023 to now',
    place: 'Gainesville, Florida',
    title: 'Ph.D. at the University of Florida',
    text: 'At UF I run neuroeconomic experiments with EEG and eye tracking, link NielsenIQ purchases from more than 60,000 households to weather data, and study how marketing and policy shape food choices. Along the way came a paper accepted at JARE, a first place case study win, second place in the USDA-AMS Data Visualization Challenge, and the Ofelia Anzola and A.S. Herlong scholarships.',
    photos: [
      { src: '/story/presenting.jpg', caption: 'Presenting the U.S. Food Hub Infrastructure Gap Index' },
      { src: '/story/scholarship.jpg', caption: 'Ofelia Anzola Memorial Scholarship, UF/IFAS' },
    ],
    art: '',
  },
  {
    when: 'Community',
    place: 'University of Florida',
    title: 'Building a home away from home',
    text: 'I served as President of the Nepalese Student Association, Treasurer and Ph.D. Representative of the Agricultural Economics Graduate Student Organization, and Assistant Director of Graduate Student Affairs in UF Student Government.',
    photos: [
      { src: '/story/uf-century-tower.jpg', caption: 'Century Tower, University of Florida', credit: 'Kate Haskell, CC BY 2.0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Century_Tower_(University_of_Florida).jpg' },
    ],
    art: '',
  },
  {
    when: 'Off the clock',
    place: 'On the field and on the trail',
    title: 'Soccer and the great outdoors',
    text: 'When I am not in the lab, you will find me on the soccer field with my team, Mustard Army, or outside exploring places like Yosemite. The mountains I grew up with still pull me outdoors.',
    photos: [
      { src: '/story/soccer-ball.jpg', caption: 'Game day', credit: 'Peter Glaser, CC0', creditUrl: 'https://commons.wikimedia.org/wiki/File:Adidas_soccer_ball_on_a_grass_pitch_(Unsplash).jpg' },
      { src: '/story/mustard-army-crest.png', caption: 'My team, Mustard Army', fit: 'contain' },
      { src: '/story/yosemite.jpg', caption: 'Yosemite Valley' },
    ],
    art: '',
  },
  {
    when: '2027',
    place: "What's next",
    title: 'The next chapter',
    text: 'I am on the 2026-27 job market for academic and industry roles where experiments, data, and economics can help people make better choices and markets work better.',
    photos: [],
    art: '',
  },
]

/* ---------- ABOUT ---------- */
export const about = {
  heading: 'Economist. Experimentalist. Data Scientist.',
  paragraphs: [
    'I am a Ph.D. candidate in the Food and Resource Economics Department at the University of Florida, advised by Dr. Bachir Kassas. My research sits at the intersection of behavioral and experimental economics, consumer decision-making, health economics, and applied econometrics.',
    'I design neuroeconomic laboratory experiments with EEG and eye tracking to identify cognitive biases and test behavioral nudges toward healthier choices. I also link NielsenIQ grocery purchases from more than 60,000 U.S. households (5.6 million household-week observations) to weather data, and estimate causal effects with fixed-effects, difference-in-differences, and event-study designs.',
    'Before UF, I earned an M.S. in Agricultural and Applied Economics at the University of Georgia, where I studied consumer preferences and market segmentation for flavored CBD products using cluster analysis (Calinski-Harabasz and Duda-Hart indices) and discrete choice models. I worked in Nepal as an Agriculture Extension Officer, analyzing production and market data for local planning.',
  ],
  interests: [
    'Behavioral and Experimental Economics',
    'Consumer Behavior and Food Choice',
    'Causal Inference',
    'Applied Microeconometrics',
    'Agricultural Marketing',
    'Food and Nutrition Policy',
    'Health Economics',
    'Demand Estimation',
    'Machine Learning',
  ],
  skillGroups: [
    { label: 'Programming and data', skills: ['Python', 'R', 'SQL', 'Stata', 'SAS', 'Julia', 'Excel'] },
    { label: 'Causal inference', skills: ['A/B testing', 'DiD and event studies', 'Synthetic control', 'IV', 'Fixed effects', 'Heterogeneous effects'] },
    { label: 'Machine learning', skills: ['scikit-learn', 'XGBoost', 'Random forest', 'K-means', 'Cross-validation', 'SHAP'] },
    { label: 'Choice modeling and experiments', skills: ['Random parameter logit', 'Latent class', 'Cluster analysis', 'WTP space', 'BDM auctions', 'Ngene', 'Qualtrics', 'iMotions', 'EEG and eye tracking'] },
    { label: 'Engineering and visualization', skills: ['Git/GitHub', 'AWS', 'HPC (SLURM)', 'Tableau', 'Power BI', 'ggplot2'] },
  ],
}

/* ---------- RESEARCH ----------
   type must be one of:
     'jmp'          Job Market Paper (shown first, highlighted)
     'publication'  Peer-reviewed publication (accepted or published)
     'review'       Under review
     'working'      Working paper
     'progress'     Work in progress
     'presentation' Conference presentation
   Optional fields: status, abstract, link, linkLabel, award
*/
export const papers = [
  {
    type: 'jmp',
    title: 'Can Attribution Bias Nudge Consumers Toward Healthier Drinks? Evidence from a Neuroeconomic Experiment',
    authors: 'Adhikari, P., Kassas, B., & Nayga Jr., R.',
    year: '2026',
    status: 'Job Market Paper',
    abstract: 'A behavioral and neuroeconomic laboratory experiment that manipulates thirst states. Willingness to pay is elicited with BDM auctions, neural correlates of attention and motivation are measured with EEG, ERP, and eye tracking, and the persistence of valuation shifts is evaluated.',
    link: 'https://doi.org/10.22004/ag.econ.404423',
    linkLabel: 'AAEA 2026 paper',
  },
  {
    type: 'publication',
    title: 'Enhancing State Marketing Program Effectiveness in Out-of-State Markets',
    authors: 'Adhikari, P., Kassas, B., Magnier, A., & Chen, L.',
    year: '2026',
    status: 'Journal of Agricultural and Resource Economics (accepted)',
    abstract: 'A randomized online choice experiment that estimates out-of-state consumer willingness to pay for "Fresh From Florida" products and how it varies across consumer segments. Funded by a USDA Federal-State Marketing Improvement Program grant.',
  },
  {
    type: 'publication',
    title: 'Economics of Chhari and Marketable-size Carp Fish in Bara, Nepal',
    authors: 'Adhikari, P., Jha, D. K., Poudel, M., Gurung, S., & Acharya, M. C.',
    year: '2019',
    status: 'Journal of Agriculture and Natural Resources, 2(1), 157-170',
    link: 'https://doi.org/10.3126/janr.v2i1.26061',
    linkLabel: 'View paper',
  },
  {
    type: 'publication',
    title: 'Economics of Rubber Production in Jhapa District of Nepal',
    authors: 'Poudel, M., Adhikari, P., Dhungana, S., Paudel, S., Thapa, K., Bidari, A., & Manandhar, R.',
    year: '2020',
    status: 'Journal of Agriculture and Natural Resources, 3(1), 198-208',
    link: 'https://doi.org/10.3126/janr.v3i1.27173',
    linkLabel: 'View paper',
  },
  {
    type: 'review',
    title: 'Weather Shocks and Food Choices: Evidence from U.S. Household Grocery Purchases',
    authors: 'Adhikari, P., Kassas, B., & Nayga Jr., R.',
    year: '2026',
    status: 'Under review, American Journal of Agricultural Economics',
    abstract: 'Links NielsenIQ grocery purchases from more than 60,000 households (5.6 million household-week observations) to NOAA weather data and uses fixed-effects models to estimate how extreme temperatures affect food spending and diet quality across income groups.',
    link: 'https://doi.org/10.22004/ag.econ.404461',
    linkLabel: 'AAEA 2026 paper',
  },
  {
    type: 'working',
    title: "Plant Disease as a Driver of Land Use Change: Evidence from Florida's Citrus Industry",
    authors: 'Adhikari, P., Ojha, L. N., & Kassas, B.',
    year: '2026',
    status: 'Working paper',
    abstract: 'Examines the economic consequences of citrus greening (Huanglongbing, HLB) for land use in Florida using spatial and panel econometric methods.',
    link: 'https://doi.org/10.22004/ag.econ.404740',
    linkLabel: 'AAEA 2026 paper',
  },
  { type: 'progress', title: 'Do Busy Minds Ignore Labels? Effect of Cognitive Load on Attention to Front-of-Pack Info Box Labeling', authors: 'Adhikari, P., & Adegbola, U. Y.', year: '' },
  { type: 'progress', title: 'Identifying and Utilizing Projection Bias in Nudging Towards Healthier Food Choice: A Neuroeconomic Laboratory Experiment', authors: 'Adhikari, P., Kassas, B., & Nayga Jr., R.', year: '' },
  { type: 'progress', title: 'Does It Reduce Spending on Sugar or Redirect Purchases? Substitution Responses to Sugar-Sweetened Beverage Taxes', authors: 'Adhikari, P., Adegbola, U. Y., Hu, C., & Aiya, F.', year: '' },
  { type: 'progress', title: 'An Exploration of Justice, Trust, Fairness, and Local Identity in Agricultural Marketing: Consumer Perceptions of the "Fresh from Florida" Program', authors: 'Aiya, F., Chen, L. A., Kassas, B., Magnier, A., Morgan, K., & Adhikari, P.', year: '' },
  { type: 'progress', title: "The Value of Origin amid Trade Tensions: Canadian Consumers' Willingness to Pay for Fresh From Florida Products", authors: 'Adhikari, P., Aiya, F., Kassas, B., Chen, L., & Magnier, A.', year: '' },
  {
    type: 'presentation',
    title: 'U.S. Food Hub Infrastructure Gap Index',
    authors: 'Adhikari, P., Hu, C., & Cai, Y.',
    year: '2026',
    status: 'USDA-AMS Data Visualization Challenge, AAEA Annual Meeting, Kansas City, MO',
    award: '2nd Place, USDA-AMS Data Visualization Challenge',
  },
  {
    type: 'presentation',
    title: 'Enhancing State Marketing Program Effectiveness in Out-of-State Markets',
    authors: 'Adhikari, P., Kassas, B., Magnier, A., & Chen, L.',
    year: '2026',
    status: 'FAMPS/IBES Track Session, AAEA Annual Meeting; and SAEA Annual Meeting',
  },
  {
    type: 'presentation',
    title: 'The Role of State Perceptions and Agricultural Awareness on Out-of-State Consumer Valuations for State-Branded Products: A Case from Florida',
    authors: 'Adhikari, P., Kassas, B., Magnier, A., & Chen, L.',
    year: '2025',
    status: '95th Annual Meeting of the Southern Economic Association',
  },
  {
    type: 'presentation',
    title: 'AMAGGI: Growing with Sustainability in the Grain Trading Business',
    authors: 'Adhikari, P., & Aiya, F.',
    year: '2025',
    status: 'AAEA/WAEA Annual Meeting, Denver, CO',
    award: '1st Place, AAEA Case Study Competition',
  },
]

/* ---------- DATA SCIENCE PROJECTS (for industry readers) ---------- */
export const projects = [
  {
    title: 'Credit Risk Analytics for Banking',
    tools: 'Python',
    text: 'PD modeling, expected loss, Vasicek credit VaR, and stress testing on public credit card data.',
    link: 'https://github.com/pa79/credit-risk-analytics-banking',
  },
  {
    title: 'Causal Inference: California Prop 22',
    tools: 'Python',
    text: 'Difference-in-differences, event studies, and synthetic control to estimate policy effects on labor and pricing outcomes.',
    link: 'https://github.com/pa79/Causal-Inference-Prop-22-',
  },
  {
    title: 'LendingClub PD Scorecard',
    tools: 'Python',
    text: 'Probability of default scorecard pipeline for retail credit risk, underwriting policy, and borrower segmentation.',
    link: 'https://github.com/pa79/lendingclub-pd-scorecard',
  },
  {
    title: 'Forecasting U.S. GDP',
    tools: 'Python',
    text: 'Reproducible macro forecasting pipeline with public data and quarterly feature engineering.',
    link: 'https://github.com/pa79/Forecasting-US-GDP',
  },
  {
    title: 'Replication with DiD and Triple DiD',
    tools: 'R',
    text: 'Replication of a long-run policy study using difference-in-differences and triple differences.',
    link: 'https://github.com/pa79/replication-paper-using-DiD-and-Tripple-DiD',
  },
  {
    title: 'U.S. Food Hub Infrastructure Gap Index',
    tools: 'R, interactive maps',
    text: 'County-level index and interactive dashboard from Census, USDA ERS, and NASS data. 2nd Place, USDA-AMS Data Visualization Challenge 2026.',
    link: '',
  },
]

/* ---------- EDUCATION AND EXPERIENCE ---------- */
export const education = [
  {
    period: '2023 to 2027 (expected May)',
    title: 'Ph.D., Food and Resource Economics',
    org: 'University of Florida, Gainesville, FL',
    note: 'GPA 3.83 / 4.00',
    bullets: ['Advised by Dr. Bachir Kassas'],
  },
  {
    period: '2021 to 2023',
    title: 'M.S., Agricultural and Applied Economics',
    org: 'University of Georgia, Athens, GA',
    note: 'GPA 3.89 / 4.00',
    bullets: ['Advised by Dr. Benjamin Campbell'],
  },
  {
    period: '2015 to 2019',
    title: 'B.S., Agriculture',
    org: 'Agriculture and Forestry University, Nepal',
    note: 'GPA 3.78 / 4.00',
    bullets: [],
  },
]

export const experience = [
  {
    period: 'Aug 2023 to present',
    title: 'Graduate Research Assistant',
    org: 'University of Florida, Food and Resource Economics',
    bullets: [
      'Linked NielsenIQ purchases from 60,000+ households to NOAA weather data; estimated effects of extreme heat on food spending and diet quality',
      'Designed and ran neuroeconomic lab experiments with EEG and eye tracking (123 participants)',
      'Built reproducible R and Python pipelines for large consumer and survey datasets',
      'Studied land use change after citrus greening with spatial and panel econometrics',
    ],
  },
  {
    period: 'Aug 2021 to May 2023',
    title: 'Graduate Research Assistant',
    org: 'University of Georgia, Agricultural and Applied Economics',
    bullets: [
      'Estimated random parameter logit and latent class models of consumer demand',
      'Built random forest and gradient boosting models',
    ],
  },
  {
    period: 'Aug 2020 to Jul 2021',
    title: 'Agriculture Extension Officer',
    org: 'Annapurna Rural Municipality, Nepal',
    bullets: ['Analyzed production and market data to inform local planning and policy decisions'],
  },
  {
    period: 'Jul 2019 to Dec 2019',
    title: 'Farm Manager',
    org: 'Firfirey Organics, Nepal',
    bullets: ['Managed production planning, labor, and logistics for organic vegetable operations'],
  },
  {
    period: 'Jan 2019 to Jun 2019',
    title: 'Research Intern',
    org: 'Nepal Agricultural Research Council',
    bullets: ['Field data collection, statistical analysis, and report preparation'],
  },
]

/* ---------- TEACHING ---------- */
export const teaching = [
  { period: 'Fall 2026', role: 'Guest Lecturer', course: 'Survey Research Methods for Economists (AEB 6817), University of Florida', text: 'Three graduate lectures on survey planning and data collection.' },
  { period: 'Fall 2026', role: 'Guest Lecturer', course: 'Economics of Agribusiness Decisions (AEB 5188), University of Florida', text: 'Individual behavior and managerial decisions across market structures.' },
  { period: 'Fall 2026', role: 'Guest Lecturer', course: 'How Do We End Poverty (IDS 2935), University of Florida', text: 'Can a small loan end poverty? Microfinance in the real world.' },
  { period: 'Spring 2023', role: 'Teaching Assistant', course: 'Agribusiness Financial Management, University of Georgia', text: 'Weekly Excel labs on farm financial measures for 40+ students.' },
  { period: 'Summer 2022', role: 'Teaching Assistant', course: 'Advanced Placement Summer Institute, University of Georgia', text: 'Supported AP Economics training for teachers.' },
  { period: '2019', role: 'Instructor', course: 'Shree Kankali Higher Secondary School, Nepal', text: 'Taught Farm Financial Management.' },
]

/* ---------- SERVICE AND LEADERSHIP ---------- */
export const service = [
  { title: 'Ad hoc reviewer', text: 'Journal of Political Economy; International Food and Agribusiness Management Review; Agribusiness' },
  { title: 'Session moderator, AAEA Annual Meeting 2026', text: 'Four sessions in food safety and nutrition, behavioral economics, environmental policy, and supply chains' },
  { title: 'Assistant Director, Graduate Student Affairs', text: 'UF Student Government Cabinet, 2025 to 2026' },
  { title: 'Treasurer and Ph.D. Representative', text: 'Agricultural Economics Graduate Student Organization, UF, 2024 to 2026' },
  { title: 'President', text: 'Nepalese Student Association, UF, 2024 to 2025' },
  { title: 'Executive Member', text: 'Gator Citrus Club and Environmental Horticulture Graduate Student Association, UF' },
]

/* ---------- AWARDS (newest first) ---------- */
export const awards = [
  { name: '2nd Place, USDA-AMS Data Visualization Challenge', year: '2026' },
  { name: 'A.S. Herlong Scholarship', year: '2026' },
  { name: 'AAEA TRUST Scholarship', year: '2026' },
  { name: 'AAEA Data Visualization Challenge Travel Scholarship', year: '2026' },
  { name: 'Graduate Student Council Travel Grant, UF', year: '2026' },
  { name: 'EHGSA Travel Grant', year: '2026' },
  { name: 'UF/IFAS Travel Award', year: '2026' },
  { name: '1st Place, AAEA Case Study Competition', year: '2025' },
  { name: '3rd Place, IFAMA Case Study Competition', year: '2025' },
  { name: 'Ofelia Anzola Memorial Scholarship', year: '2025' },
  { name: 'Grinter Fellowship, UF Graduate School', year: '2023' },
  { name: 'Merit Scholarship, Agriculture and Forestry University', year: '2015 to 2019' },
  { name: 'Golden Jubilee Scholarship, Government of India', year: '2015' },
]

export const contact = {
  office: '1172 McCarty Hall A, Gainesville, FL 32611',
  department: 'Food and Resource Economics, University of Florida',
  blurb: 'I welcome conversations about academic and industry roles, research collaborations, and speaking invitations.',
}
