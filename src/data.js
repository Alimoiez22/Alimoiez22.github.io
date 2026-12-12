// All page content. Every number comes from the linked repository, the dashboard shown, or Ali's LinkedIn profile.
const GH = 'https://github.com/Alimoiez22/';
const report = (repo) => `${GH}${repo}/blob/HEAD/report/Project_Report.pdf`;

export const featured = [
  {
    name: 'RoomSentinel', area: 'Analytics and BI', toolKeys: ['fabric','powerbi','dax'], fit: 'full',
    text: 'Flags hotel bookings likely to be cancelled. A team of four at NETSOL built it; my part was the Power BI model and a four-page report on 51 DAX measures over 119,390 bookings.',
    tools: 'Microsoft Fabric, Power BI, DAX',
    images: [['room-1', 'Booking overview'], ['room-2', 'Demand calendar'], ['room-3', 'Cancellation drivers'], ['room-4', 'Cancellation risk model']],
    links: [],
  },
  {
    name: 'AIS Mobility Data Warehouse', area: 'Data Engineering', toolKeys: ['postgres','postgis','mobilitydb','docker'], fit: 'shot',
    text: 'A warehouse built from 15.8 million ship reports. Storing rows in location order made a small-area search 99 times faster.',
    tools: 'PostgreSQL, PostGIS, MobilityDB, Docker',
    images: [['ais-1', 'One day of shipping in Danish waters'], ['ais-2', 'Conceptual schema'], ['ais-3', 'Spatial index benchmark']],
    links: [['Case study', 'work/ais-mobility-warehouse.html'], ['Live dashboard', 'https://alimoiez22.github.io/ais-mobility-warehouse/'], ['Code', GH + 'ais-mobility-warehouse'], ['Report', report('ais-mobility-warehouse')]],
  },
  {
    name: 'Sentinel-AQ', area: 'Data Engineering', toolKeys: ['python','postgres','postgis','airflow','docker'], fit: 'chart',
    text: 'An air-quality pipeline that repairs itself and proves it: none of 48,672 published rows were wrong against a full rebuild.',
    tools: 'Python, PostgreSQL, PostGIS, Airflow, Docker',
    images: [['sentinel-3', 'Monthly PM2.5 in Lahore'], ['sentinel-1', 'Operations dashboard'], ['sentinel-2', 'Airflow pipeline']],
    links: [['Case study', 'work/sentinel-aq.html'], ['Code', GH + 'sentinel-aq'], ['Report', report('sentinel-aq')]],
  },
  {
    name: 'Lahore PM2.5 Forecasting', area: 'Machine Learning', toolKeys: ['python','lightgbm','mlflow','fastapi'], fit: 'chart',
    text: 'Twelve hours ahead, its error is 39.6 µg/m³ lower than assuming the air stays as it is. At 48 to 72 hours it is no better than the seasonal average.',
    tools: 'LightGBM, MLflow, FastAPI',
    images: [['pm25-1', 'Forecast error by horizon'], ['pm25-2', 'Interval coverage by month']],
    links: [['Case study', 'work/lahore-pm25-mlops.html'], ['Code', GH + 'lahore-pm25-mlops'], ['Report', report('lahore-pm25-mlops')]],
  },
  {
    name: 'Lahore Smog Attribution', area: 'Machine Learning', toolKeys: ['python','pandas','matplotlib'], fit: 'chart',
    text: 'Do crop fires explain Lahore’s smog? Over 644 winter days, they added no significant forecast gain over weather alone. The one clear link is on the same day, and may partly be shared weather.',
    tools: 'Python, satellite fire data, ERA5 weather',
    images: [['smog-1', 'Effect of upwind fires by day']],
    links: [['Case study', 'work/lahore-smog-attribution.html'], ['Code', GH + 'lahore-smog-attribution'], ['Report', report('lahore-smog-attribution')]],
  },
  {
    name: 'Retail Sales Forecasting', area: 'Final Year Project', toolKeys: ['python','xgboost','mlflow','fastapi','powerbi'], fit: 'chart',
    text: 'My final-year project. Store and product forecasts with 11.28% error, against 17.42% for a 28-day average.',
    tools: 'XGBoost, MLflow, FastAPI, Power BI',
    images: [['fyp-1', 'XGBoost against simple baselines'], ['fyp-2', 'Forecast and stock cover']],
    links: [['Project page', 'final-year-project.html'], ['Code', GH + 'retail-forecasting-inventory-health'], ['Report', report('retail-forecasting-inventory-health')]],
  },
  {
    name: 'AIS Streaming Lakehouse', area: 'Data Engineering', toolKeys: ['kafka','flink','spark','duckdb'], fit: 'chart',
    text: 'Flink and Spark read the same disordered ship data. Under heavy disorder, 43% of Flink’s and 64% of Spark’s five-minute windows were exactly right.',
    tools: 'Kafka, Flink SQL, PySpark, DuckDB',
    images: [['stream-1', 'Correctness by watermark delay'], ['stream-2', 'Resource use']],
    links: [['Code', GH + 'ais-streaming-lakehouse'], ['Report', report('ais-streaming-lakehouse')]],
  },
  {
    name: 'Vessel-Type Classification', area: 'Machine Learning', toolKeys: ['python','sklearn','duckdb'], fit: 'chart',
    text: 'Predicts a ship’s type from how it moves. Macro-F1 is 0.62 on new ships the same day, and 0.45 to 0.47 on other days.',
    tools: 'Python, scikit-learn, DuckDB',
    images: [['vessel-1', 'Confusion matrices'], ['vessel-2', 'Effect of data leakage']],
    links: [['Code', GH + 'ais-vessel-type-classification'], ['Report', report('ais-vessel-type-classification')]],
  },
];

export const earlier = [
  { name: 'Sentiment Analysis', text: 'Sorts tweets into positive and negative, right 77.4% of the time.', repo: 'Social-Media-Sentiment-Analysis', report: true, images: [['sent-1', 'Positive words'], ['sent-2', 'Negative words']] },
  { name: 'Customer Segmentation', text: 'Groups delivery locations by how recently, how often and how much they buy.', repo: 'Customer-Segmentation-Analysis', report: true, images: [['seg-1', 'Customer groups'], ['seg-2', 'Choosing the number of groups']] },
  { name: 'Supply Chain Optimization', text: 'Plans shipments with linear programming, 4.1% cheaper on made-up regions.', repo: 'Supply-Chain-Optimization', report: true, images: [['supply-1', 'Supply chain dashboard']] },
  { name: 'Sales Dashboard in Excel', text: 'An interactive dashboard, built by following a tutorial.', repo: 'excel-dashboard', images: [['excel-1', 'Excel sales dashboard']] },
  { name: 'Financial Risk Assessment', text: 'Predicts loan default, and shows why a 99% score was too good to be true.', repo: 'Financial-Risk-Assessment', report: true, images: [['risk-1', 'Feature importance'], ['risk-2', 'Risk scores']] },
  { name: 'Predictive Sales Forecasting', text: 'Tests ARIMA and finds that repeating last month does just as well.', repo: 'Predictive-Sales-Forecasting-', report: true, images: [['sales-1', 'Actual and forecast sales'], ['sales-2', 'Sales decomposition']] },
];

export const more = [
  ['Cyclistic bike-share capstone', 'BigQuery and Tableau', 'https://public.tableau.com/app/profile/ali.moiez/viz/Cyclistic_Capstone_Professional_Project/Cyclistic'],
  ['PyMEOS pull request', 'Open source, waiting for review, written with Claude Code’s help', 'https://github.com/MobilityDB/PyMEOS/pull/160'],
  ['Sales dashboard in Power BI', 'Built by following a tutorial', GH + 'power-bi-dashboard-'],
  ['Accenture job simulation', 'Excel and PowerPoint', GH + 'Accenture-Data-Analytics-and-Visualization-Virtual-Internship'],
  ['Tata job simulation', 'Power BI', GH + 'TATA-Data-Visualization-Internship'],
];

const LL = 'https://www.linkedin.com/learning/certificates/';
export const certificates = [
  ['google', 'Google', 'Google Business Intelligence Professional Certificate', 'Aug 2025', 'https://www.coursera.org/account/accomplishments/specialization/certificate/AVG5PQ2TUCY1'],
  ['coursera', 'Coursera', 'Foundations: Data, Data, Everywhere', 'Jun 2025', 'https://www.coursera.org/account/accomplishments/certificate/7B2KF2NEEF6Z'],
  ['iiba', 'IIBA', 'Business Analysis Foundations', 'Jun 2025', LL + '9c0a51f1fde9c6fdda6b9a5e414ada9fd101760da1cacda62c014afbf22deb16/'],
  ['pmi', 'Project Management Institute', 'Generative AI for Business Analysts', 'Jun 2025', LL + '5e221f3e7ae9bd3745755e59db5ebe4c326c5324fd3ba85b5012fc41bb9dc1a7/'],
  ['codecademy', 'Codecademy', 'Learn SQL', 'May 2025', 'https://www.codecademy.com/profiles/method2384019486/certificates/042a4e5884e3eb6ea1f2a12be6abb851'],
  ['linkedin', 'LinkedIn Learning', 'SQL for Data Analysis', 'May 2025', LL + 'dad468b79613246cf6ae78d09d02a18173d0d7716bc3a0df2ab4721d98fbda4b/'],
  ['linkedin', 'LinkedIn Learning', 'Power BI Essential Training', 'May 2025', LL + '7ff27cf768091e4e196cff9309c1350cf16e0dbdd5b579cab802369013c98475/'],
  ['linkedin', 'LinkedIn Learning', 'Learning Power BI Desktop', 'May 2025', LL + '30bf73eff29165d015222592993a23e0b9da96737b44e80d33afcd629010ddb3/'],
  ['linkedin', 'LinkedIn Learning', 'Power BI: Dashboards for Beginners', 'May 2025', LL + '52ef92bef1db4f6242a702d8b8f655b518760ea49dc2021bfe7bf57bc821249e/'],
  ['forage', 'Accenture on Forage', 'Data Analytics and Visualization job simulation', 'May 2025', 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/T6kdcdKSTfg2aotxT/hzmoNKtzvAzXsEqx8_T6kdcdKSTfg2aotxT_TyGnsefEQtgbN4aaW_1747998056812_completion_certificate.pdf'],
  ['forage', 'Tata on Forage', 'Data Visualisation job simulation', 'May 2025', 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_TyGnsefEQtgbN4aaW_1747997660195_completion_certificate.pdf'],
  ['hplife', 'HP LIFE', 'Data Science and Analytics', 'Jun 2025', 'assets/work/cert-hp-data-science.jpg', true],
  ['hplife', 'HP LIFE', 'Business Communications', 'Jun 2025', 'assets/work/cert-hp-communications.jpg', true],
];

export const experience = [
  ['netsol', 'Data Engineering Intern', 'NETSOL Technologies, Lahore', 'Oct to Dec 2026', 'I build batch and streaming pipelines with Pub/Sub, Dataflow and BigQuery, bring data in with Microsoft Fabric, and transform it with PySpark into Delta Lake.'],
  ['netsol', 'Big Data Analytics Trainee', 'NETSOL and NAVTTC, Lahore', 'Sep to Oct 2026', 'Selected for Cohort 2 of a fully funded program in cloud data engineering.'],
  ['kangaroo', 'Business Analytics Intern', 'Kangaroo Ventures, remote', 'Jun to Aug 2025', 'Built four Power BI dashboards that reduced reporting time by 30%, and helped analyze more than 50,000 rows of data.'],
  [null, 'Lead Generation and Reporting Assistant', 'Freelance', 'Jun 2022 to Oct 2024', ''],
  ['iub', 'BS Computer Science', 'Islamia University of Bahawalpur', 'Sep 2022 to Jun 2026', ''],
];


// Tools shown with logos: key -> [name, logo file in assets/tools]. Only tools used in a project or at work.
export const tools = {
  python: ['Python', 'python'], sql: ['SQL', 'sql'], spark: ['PySpark', 'apachespark'], delta: ['Delta Lake', 'delta'],
  kafka: ['Kafka', 'apachekafka'], flink: ['Flink SQL', 'apacheflink'], airflow: ['Airflow', 'apacheairflow'], docker: ['Docker', 'docker'],
  gcp: ['Google Cloud', 'googlecloud'], bigquery: ['BigQuery', 'googlebigquery'], dataflow: ['Dataflow', 'googledataflow'], pubsub: ['Pub/Sub', 'googlepubsub'],
  fabric: ['Microsoft Fabric', 'fabric'], postgres: ['PostgreSQL', 'postgresql'], postgis: ['PostGIS', 'postgis'], mobilitydb: ['MobilityDB', 'mobilitydb'],
  duckdb: ['DuckDB', 'duckdb'], sqlserver: ['T-SQL', 'microsoftsqlserver'], powerbi: ['Power BI', 'powerbi'], dax: ['DAX', 'dax'],
  tableau: ['Tableau', 'tableau'], lookerstudio: ['Looker Studio', 'lookerstudio'], excel: ['Excel', 'excel'], pandas: ['pandas', 'pandas'],
  numpy: ['NumPy', 'numpy'], sklearn: ['scikit-learn', 'scikitlearn'], xgboost: ['XGBoost', 'xgboost'], lightgbm: ['LightGBM', 'lightgbm'],
  mlflow: ['MLflow', 'mlflow'], matplotlib: ['Matplotlib', 'matplotlib'], fastapi: ['FastAPI', 'fastapi'], pytest: ['pytest', 'pytest'],
  git: ['Git', 'git'], github: ['GitHub', 'github'], actions: ['GitHub Actions', 'githubactions'], jupyter: ['Jupyter', 'jupyter'],
  vscode: ['VS Code', 'vscode'], claude: ['Claude Code', 'claude'],
};
