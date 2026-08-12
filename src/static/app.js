document.addEventListener("DOMContentLoaded", () => {
  const activitiesList = document.getElementById("activities-list");
  const activitySelect = document.getElementById("activity");
  const signupForm = document.getElementById("signup-form");
  const messageDiv = document.getElementById("message");

  const extraActivities = {
    "Beach Volleyball": {
      description: "Team-based volleyball on the sand, suitable for all skill levels.",
      schedule: "Weekends 10:00 AM - 12:00 PM",
      max_participants: 20,
      participants: [],
    },
    "Rock Climbing Clinic": {
      description: "Indoor rock climbing session focusing on technique and safety.",
      schedule: "Tuesday 6:00 PM - 8:00 PM",
      max_participants: 15,
      participants: [],
    },
    "Watercolor Painting": {
      description: "Guided watercolor workshop with materials provided.",
      schedule: "Saturday 1:00 PM - 3:00 PM",
      max_participants: 12,
      participants: [],
    },
    "Pottery Wheel Workshop": {
      description: "Hands-on pottery class to shape and glaze your creations.",
      schedule: "Sunday 2:00 PM - 4:00 PM",
      max_participants: 10,
      participants: [],
    },
    "Chess Strategy Group": {
      description: "Weekly chess meetings to learn openings and endgames.",
      schedule: "Thursday 7:00 PM - 9:00 PM",
      max_participants: 16,
      participants: [],
    },
    "Creative Writing Circle": {
      description: "Collaborative writing sessions with prompts and peer reviews.",
      schedule: "Monday 6:00 PM - 8:00 PM",
      max_participants: 14,
      participants: [],
    },
  };

  // Function to fetch activities from API
  async function fetchActivities() {
    try {
      const response = await fetch("/activities");
      const activities = await response.json();

      // Clear loading message
      activitiesList.innerHTML = "";

      // Populate activities list
      Object.entries(activities).forEach(([name, details]) => {
        const activityCard = document.createElement("div");
        activityCard.className = "activity-card";

        const spotsLeft = details.max_participants - details.participants.length;

        activityCard.innerHTML = `
          <h4>${name}</h4>
          <p>${details.description}</p>
          <p><strong>Schedule:</strong> ${details.schedule}</p>
          <p><strong>Availability:</strong> ${spotsLeft} spots left</p>
        `;

        activitiesList.appendChild(activityCard);

        // Add option to select dropdown
        const option = document.createElement("option");
        option.value = name;
        option.textContent = name;
        activitySelect.appendChild(option);
      });
    } catch (error) {
      activitiesList.innerHTML = "<p>Failed to load activities. Please try again later.</p>";
      console.error("Error fetching activities:", error);
    }
  }

  // Handle form submission
  signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const activity = document.getElementById("activity").value;

    try {
      const response = await fetch(
        `/activities/${encodeURIComponent(activity)}/signup?email=${encodeURIComponent(email)}`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (response.ok) {
        messageDiv.textContent = result.message;
        messageDiv.className = "success";
        signupForm.reset();
      } else {
        messageDiv.textContent = result.detail || "An error occurred";
        messageDiv.className = "error";
      }

      messageDiv.classList.remove("hidden");

      // Hide message after 5 seconds
      setTimeout(() => {
        messageDiv.classList.add("hidden");
      }, 5000);
    } catch (error) {
      messageDiv.textContent = "Failed to sign up. Please try again.";
      messageDiv.className = "error";
      messageDiv.classList.remove("hidden");
      console.error("Error signing up:", error);
    }
  });

  // Initialize app
  fetchActivities();
});
