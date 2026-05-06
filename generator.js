function generateResume() {
    rName.innerText = name.value;
    rRole.innerText = role.value;
    rLocation.innerText = location.value;
    rPhone.innerText = phone.value;
    rEmail.innerText = email.value;
    rSummary.innerText = summary.value;
    rPhoto.src = photo.value || "https://via.placeholder.com/100";

    // Skills
    let skillsArr = skills.value.split(",");
    rSkills.innerHTML = skillsArr.map(s =>
        `<span class="skill-tag">${s.trim()}</span>`
    ).join("");

    // Experience
    let expArr = experience.value.split("\n");
    rExperience.innerHTML = "";

    expArr.forEach(line => {
        let [title, company, date, desc] = line.split("|");

        if(title){
            let bullets = desc ? desc.split(",").map(d => `<li>${d}</li>`).join("") : "";

            rExperience.innerHTML += `
                <div class="job">
                    <div class="job-title">${title} - ${company}</div>
                    <div class="job-date">${date}</div>
                    <ul>${bullets}</ul>
                </div>
            `;
        }
    });
}
