const input = document.getElementById("jobInput");
const btn = document.getElementById("searchBtn");
const statusBar = document.getElementById("status-bar");
const jobList = document.getElementById("job-list");

// Set date
document.getElementById("today-date").textContent =
  new Date().toDateString();

// Search
btn.addEventListener("click", searchJobs);
input.addEventListener("keydown", e => {
  if (e.key === "Enter") searchJobs();
});

async function searchJobs() {
  const query = input.value.trim();
  if (!query) {
    statusBar.textContent = "Please enter a keyword.";
    return;
  }

  statusBar.textContent = "Loading...";
  jobList.innerHTML = "";

  try {
    const res = await fetch(
      `https://remotive.com/api/remote-jobs?search=${query}`
    );
    const data = await res.json();
    const jobs = data.jobs.slice(0, 8);

    if (!jobs.length) {
      statusBar.textContent = "No jobs found.";
      return;
    }

    statusBar.textContent = `${jobs.length} jobs found`;

    jobs.forEach(job => {
      const card = document.createElement("div");
      card.className = "job-card";

      card.innerHTML = `
        <h3>${job.title}</h3>
        <p><strong>${job.company_name}</strong></p>
        <p>${job.candidate_required_location}</p>
        <a href="${job.url}" target="_blank" class="apply-btn">Apply</a>
      `;

      jobList.appendChild(card);
    });

  } catch (error) {
    statusBar.textContent = "Error fetching jobs.";
  }
}