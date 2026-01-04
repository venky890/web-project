const data = {
  title: "Technical Project Management",
  short_description:
    "You can learn project management by applying the simple methods of project management.",
  tasks: [
    {
      task_title: "Explore the world of management",
      assets: [
        {
          asset_title: "Technical Project Management",
          asset_description:
            "Story of Alignment Scope of Agility Specific Accountable Staggering Approach",
          asset_content: "https://www.youtube.com/embed/TiMRwri1xJ8",
          asset_content_type: "video"
        },
        {
          asset_title: "Threadbuild",
          asset_description:
            "Watch the video and thread build, and jot out key threads while watching that video.",
          asset_content_type: "threadbuilder"
        },
        {
          asset_title: "Structure you pointers",
          asset_description:
            "Write a 400-500 word article from your thread.",
          asset_content_type: "article"
        },
        {
          asset_title: "4SA Method",
          asset_description: "To explore more read more",
          asset_content_type: "display_article"
        }
      ]
    }
  ]
};

/* ---------------- Page Header ---------------- */
document.getElementById("pageTitle").innerText = data.title;
document.getElementById("pageDesc").innerText = data.short_description;

/* ---------------- Journey Board ---------------- */
const journeyList = document.getElementById("journeyList");
journeyList.innerHTML = `
  <li class="active">${data.tasks[0].task_title}</li>
  ${data.tasks[0].assets.map(a => `<li>${a.asset_title}</li>`).join("")}
`;

/* ---------------- Cards Rendering ---------------- */
const container = document.getElementById("cardsContainer");

data.tasks[0].assets.forEach(asset => {
  let card = document.createElement("div");
  card.className = "card";

  let content = `
    <div class="card-header">${asset.asset_title}</div>
    <p><b>Description:</b> ${asset.asset_description}</p>
  `;

  if (asset.asset_content_type === "video") {
    content += `
      <iframe class="video"
        src="${asset.asset_content}"
        frameborder="0"
        allowfullscreen></iframe>
    `;
  }

  if (asset.asset_content_type === "threadbuilder") {
    content += `
      <h4>Thread A</h4>
      <div class="input-row">
        <input placeholder="Sub Thread 1">
        <input placeholder="Sub Interpretation 1">
      </div>
      <button class="sub-btn">+ Sub Thread</button>
      <textarea placeholder="Summary for Thread A"></textarea>
    `;
  }

  if (asset.asset_content_type === "article") {
    content += `
      <input placeholder="Title">
      <textarea class="large-text" placeholder="Write your article here..."></textarea>
    `;
  }

  if (asset.asset_content_type === "display_article") {
    content += `
      <p>
        The 4SA Method explains how to convert ideas into
        structured project execution using strategy and action.
      </p>
    `;
  }

  card.innerHTML = content;
  container.appendChild(card);
});

const journeyItems = [
  "Explore the world of management",
  "Technical Project Management",
  "Threadbuild",
  "Structure you pointers",
  "4SA Method"
];

const list = document.querySelector(".journey-board ul");
list.innerHTML = "";

journeyItems.forEach((item, index) => {
  const li = document.createElement("li");
  li.textContent = item;
  if (index === 0) li.classList.add("active");
  list.appendChild(li);
});
