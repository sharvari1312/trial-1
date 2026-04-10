// api.js

const api = {
  scholarships: [
    {name:'Central Sector Scholarship Scheme', org:'Ministry of Education, Govt. of India', type:'central', amount:'₹12,000 / year', deadline:'30 Nov 2026', match:96, tags:['Government','Merit','Income-based']},
    {name:'Post-Matric Scholarship for OBC Students', org:'Ministry of Social Justice', type:'central', amount:'Full fee reimbursement', deadline:'15 Jan 2027', match:91, tags:['OBC','Government','Income-based']},
    {name:'INSPIRE Scholarship for Higher Education', org:'Dept. of Science & Technology', type:'merit', amount:'₹80,000 / year', deadline:'15 Nov 2026', match:88, tags:['STEM','Merit','UG']},
    {name:'Pragati Scholarship (Girls)', org:'AICTE', type:'central', amount:'₹50,000 / year', deadline:'30 Nov 2026', match:85, tags:['Girls','Technical','Income-based']},
    {name:'Maharashtra State Merit Scholarship', org:'Government of Maharashtra', type:'state', amount:'₹15,000 / year', deadline:'20 Dec 2026', match:82, tags:['State','Merit','Domicile']},
    {name:'National Means-cum-Merit Scholarship', org:'Ministry of Education', type:'merit', amount:'₹12,000 / year', deadline:'15 Nov 2026', match:76, tags:['School','Income-based','Merit']},
    {name:'Minority Community Pre-Matric Scholarship', org:'Minority Affairs', type:'central', amount:'₹10,000 / year', deadline:'10 Jan 2027', match:72, tags:['Minority','School','Income-based']},
    {name:'PwD Scholarship Support', org:'NHFDC', type:'central', amount:'₹20,000 – ₹50,000 / year', deadline:'28 Feb 2027', match:68, tags:['PwD','Any stream','Support']},
    {name:'Rajasthan State UG Scholarship', org:'Government of Rajasthan', type:'state', amount:'₹10,000 / year', deadline:'31 Jan 2027', match:64, tags:['State','UG','Income-based']},
    {name:'Tata Capital Pankh Scholarship', org:'Tata Capital Ltd.', type:'private', amount:'Up to ₹50,000 / year', deadline:'15 Dec 2026', match:61, tags:['Private','UG/PG','Merit']},
    {name:'Swanath Scholarship', org:'AICTE', type:'state', amount:'₹50,000 / year', deadline:'30 Nov 2026', match:55, tags:['Orphan/Ward','Technical','Support']},
    {name:'Private Excellence Grant', org:'Education Foundation', type:'private', amount:'₹25,000 / year', deadline:'12 Feb 2027', match:53, tags:['Private','Merit','General']}
  ],
  typeMeta: {
    all: {label:'All'},
    central: {label:'Central'},
    state: {label:'State'},
    merit: {label:'Merit'},
    private: {label:'Private'}
  }
};

window.api = api;
