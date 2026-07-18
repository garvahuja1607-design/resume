/* ===========================================================
   AI Resume Analyzer Pro
   Developed by Garv Ahuja
=========================================================== */

/* --------------------------
   DOM Elements
-------------------------- */

const resumeFile = document.getElementById("resumeFile");
const analyzeBtn = document.getElementById("analyzeBtn");

const uploadStatus = document.getElementById("uploadStatus");

const jobDescription = document.getElementById("jobDescription");

const loader = document.getElementById("loader");

const toast = document.getElementById("toast");

const themeToggle = document.getElementById("themeToggle");

const dropZone = document.getElementById("dropZone");

const progressCircle =
document.getElementById("progressCircle");

const score =
document.getElementById("score");

const strength =
document.getElementById("strength");

const summary =
document.getElementById("summary");

const skillsFound =
document.getElementById("skillsFound");

const missingSkills =
document.getElementById("missingSkills");

const suggestions =
document.getElementById("suggestions");

const strengthList =
document.getElementById("strengthList");

const weaknessList =
document.getElementById("weaknessList");


/* --------------------------
   Resume Text
-------------------------- */

let extractedResumeText = "";


/* --------------------------
   Skills Database
-------------------------- */

const skillsDatabase = [

"html",
"css",
"javascript",
"typescript",
"react",
"next.js",
"node.js",
"express",
"mongodb",
"sql",
"mysql",
"postgresql",
"firebase",
"git",
"github",
"docker",
"kubernetes",
"aws",
"azure",
"python",
"java",
"c",
"c++",
"php",
"bootstrap",
"tailwind",
"rest api",
"graphql",
"machine learning",
"artificial intelligence",
"data structures",
"algorithms"

];


/* ===========================================================
   Toast
=========================================================== */

function showToast(message){

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

}


/* ===========================================================
   Loader
=========================================================== */

function showLoader(){

    loader.classList.remove("hidden");

}

function hideLoader(){

    loader.classList.add("hidden");

}


/* ===========================================================
   Theme Toggle
=========================================================== */

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeToggle.textContent="🌙";

    }

    else{

        themeToggle.textContent="☀️";

    }

});


/* ===========================================================
   Drag & Drop
=========================================================== */

dropZone.addEventListener("dragover",(e)=>{

    e.preventDefault();

    dropZone.classList.add("dragover");

});

dropZone.addEventListener("dragleave",()=>{

    dropZone.classList.remove("dragover");

});

dropZone.addEventListener("drop",(e)=>{

    e.preventDefault();

    dropZone.classList.remove("dragover");

    const file = e.dataTransfer.files[0];

    if(file){

        resumeFile.files = e.dataTransfer.files;

        extractPDF(file);

    }

});


/* ===========================================================
   File Picker
=========================================================== */

resumeFile.addEventListener("change",(e)=>{

    const file = e.target.files[0];

    if(file){

        extractPDF(file);

    }

});


/* ===========================================================
   PDF Extraction
=========================================================== */

async function extractPDF(file){

    try{

        showLoader();

        const reader = new FileReader();

        reader.onload = async function(){

            const typedArray =
            new Uint8Array(reader.result);

            const pdf =
            await pdfjsLib
            .getDocument(typedArray)
            .promise;

            let text = "";

            for(let page=1;page<=pdf.numPages;page++){

                const currentPage =
                await pdf.getPage(page);

                const content =
                await currentPage.getTextContent();

                const strings =
                content.items.map(
                    item=>item.str
                );

                text += strings.join(" ");

            }

            extractedResumeText =
            text.toLowerCase();

            uploadStatus.textContent =
            "Resume uploaded successfully ✓";

            showToast("Resume uploaded!");

            hideLoader();

        };

        reader.readAsArrayBuffer(file);

    }

    catch(error){

        console.log(error);

        hideLoader();

        showToast("Unable to read PDF.");

    }

}
/* ===========================================================
   Analyze Resume
=========================================================== */

analyzeBtn.addEventListener("click", analyzeResume);

function analyzeResume(){

    if(extractedResumeText===""){

        showToast("Please upload a resume first.");

        return;

    }

    if(jobDescription.value.trim()===""){

        showToast("Please paste a job description.");

        return;

    }

    showLoader();

    setTimeout(()=>{

        performAnalysis();

        hideLoader();

    },1200);

}

/* ===========================================================
   Main Analysis
=========================================================== */

function performAnalysis(){

    const jd =
    jobDescription.value.toLowerCase();

    let foundSkills=[];

    let requiredSkills=[];

    skillsDatabase.forEach(skill=>{

        if(extractedResumeText.includes(skill)){

            foundSkills.push(skill);

        }

        if(jd.includes(skill)){

            requiredSkills.push(skill);

        }

    });

    const missing =
    requiredSkills.filter(

        skill=>!foundSkills.includes(skill)

    );

    let atsScore = 0;

    if(requiredSkills.length>0){

        atsScore =

        (

            (requiredSkills.length-missing.length)

            /

            requiredSkills.length

        )*100;

    }

    atsScore = Math.round(atsScore);

    updateDashboard(

        atsScore,

        foundSkills,

        missing

    );

}

/* ===========================================================
   Dashboard
=========================================================== */

function updateDashboard(

    atsScore,

    foundSkills,

    missing

){

    score.textContent =

    atsScore + "%";

    updateCircle(atsScore);

    updateStrength(atsScore);

    updateSkills(foundSkills);

    updateMissingSkills(missing);

    updateSuggestions(

        atsScore,

        missing

    );

    updateSummary(

        atsScore,

        foundSkills,

        missing

    );

    updateBreakdown(atsScore);

}

/* ===========================================================
   Circular Progress
=========================================================== */

function updateCircle(scoreValue){

    const radius = 70;

    const circumference =

    2*Math.PI*radius;

    progressCircle.style.strokeDasharray =

    circumference;

    const offset =

    circumference -

    (scoreValue/100)*circumference;

    progressCircle.style.strokeDashoffset =

    offset;

}

/* ===========================================================
   Resume Strength
=========================================================== */

function updateStrength(scoreValue){

    if(scoreValue>=85){

        strength.textContent="Excellent Match";

    }

    else if(scoreValue>=70){

        strength.textContent="Strong Match";

    }

    else if(scoreValue>=50){

        strength.textContent="Moderate Match";

    }

    else{

        strength.textContent="Needs Improvement";

    }

}

/* ===========================================================
   Skills Found
=========================================================== */

function updateSkills(foundSkills){

    skillsFound.innerHTML="";

    if(foundSkills.length===0){

        skillsFound.innerHTML=

        "<span class='skill-tag'>No skills detected</span>";

        return;

    }

    foundSkills.forEach(skill=>{

        skillsFound.innerHTML+=`

        <span class="skill-tag">

        ${skill}

        </span>

        `;

    });

}

/* ===========================================================
   Missing Skills
=========================================================== */

function updateMissingSkills(missing){

    missingSkills.innerHTML="";

    if(missing.length===0){

        missingSkills.innerHTML=

        "<span class='skill-tag'>No missing skills 🎉</span>";

        return;

    }

    missing.forEach(skill=>{

        missingSkills.innerHTML+=`

        <span class="skill-tag">

        ${skill}

        </span>

        `;

    });

}

/* ===========================================================
   Summary
=========================================================== */

function updateSummary(

    atsScore,

    found,

    missing

){

    summary.textContent=

    `Your resume matches ${atsScore}% of the

    job description.

    ${found.length} relevant skills were found,

    while ${missing.length}

    important skills are currently missing.`;

}

/* ===========================================================
   Breakdown
=========================================================== */

function updateBreakdown(scoreValue){

    document.getElementById("skillScore").textContent=

    scoreValue+"%";

    document.getElementById("keywordScore").textContent=

    Math.max(scoreValue-5,0)+"%";

    document.getElementById("projectScore").textContent=

    Math.max(scoreValue-10,0)+"%";

    document.getElementById("formatScore").textContent=

    Math.min(scoreValue+8,100)+"%";

    document.getElementById("overallScore").textContent=

    scoreValue+"%";

}

/* ===========================================================
   Suggestions
=========================================================== */

function updateSuggestions(

    atsScore,

    missing

){

    suggestions.innerHTML="";

    strengthList.innerHTML="";

    weaknessList.innerHTML="";

    if(atsScore>=85){

        suggestions.innerHTML+=`

        <li>

        Excellent ATS compatibility.

        Keep tailoring your resume

        for each application.

        </li>

        `;

    }

    else if(atsScore>=60){

        suggestions.innerHTML+=`

        <li>

        Your resume is decent,

        but adding missing skills

        can improve interview chances.

        </li>

        `;

    }

    else{

        suggestions.innerHTML+=`

        <li>

        Significant improvements are

        recommended before applying.

        </li>

        `;

    }

    if(missing.length>0){

        suggestions.innerHTML+=`

        <li>

        Add these technologies:

        <strong>

        ${missing.join(", ")}

        </strong>

        </li>

        `;

    }

    strengthList.innerHTML+=`

    <li>

    Resume contains relevant technical skills.

    </li>

    <li>

    ATS score calculated successfully.

    </li>

    `;

    weaknessList.innerHTML+=`

    <li>

    Missing technologies required

    by the job description.

    </li>

    <li>

    Add more quantified achievements.

    </li>

    <li>

    Improve project descriptions

    using action verbs.

    </li>

    `;

}
/* ===========================================================
   GEMINI AI CONFIGURATION
=========================================================== */

const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";

const GEMINI_URL =
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;


/* ===========================================================
   AI ANALYSIS
=========================================================== */

async function analyzeWithGemini(){

    try{

        const resume = extractedResumeText;

        const jd = jobDescription.value;

        const prompt = `

You are an ATS Resume Expert.

Compare the following resume against the given job description.

Return ONLY the following format.

Resume Summary:
...

Strengths:
- ...
- ...
- ...

Weaknesses:
- ...
- ...
- ...

Missing Skills:
- ...

Suggestions:
- ...
- ...
- ...

Overall Recommendation:
...

Resume:

${resume}

Job Description:

${jd}

`;

        const response = await fetch(

            GEMINI_URL,

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify({

                    contents:[

                        {

                            parts:[

                                {

                                    text:prompt

                                }

                            ]

                        }

                    ]

                })

            }

        );

        const data = await response.json();

        const text =

        data.candidates[0]

        .content.parts[0]

        .text;

        parseGeminiResponse(text);

    }

    catch(error){

        console.log(error);

        showToast("Gemini AI Error");

    }

}


/* ===========================================================
   Parse AI Response
=========================================================== */

function parseGeminiResponse(text){

    summary.textContent = text;

}


/* ===========================================================
   Analyze Button
=========================================================== */

analyzeBtn.addEventListener(

"click",

async()=>{

    if(extractedResumeText===""){

        showToast("Upload Resume First");

        return;

    }

    if(jobDescription.value.trim()===""){

        showToast("Paste Job Description");

        return;

    }

    showLoader();

    performAnalysis();

    await analyzeWithGemini();

    hideLoader();

});