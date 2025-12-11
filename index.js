document.addEventListener("scroll", () => {
    const skills = document.querySelectorAll(".progress-bar div");

    skills.forEach(skill => {
        const rect = skill.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            skill.style.width = skill.getAttribute("data-progress") + "%";
        }
    });
});


