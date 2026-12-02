let genreTags = [];
let dropdown = document.getElementById("genre");
function addGenre() {
  genreTags.push(dropdown.options[dropdown.selectedIndex].text);
  renderTags();
};
function renderTags() {
  const tags = document.getElementsByClassName("genre-tag");
  const tagBox = document.getElementById("tag-box");
  while(tags[0]) {
    tags[0].remove();
  };
  for (let i = 0; i < genreTags.length; i++) {
    const newTag = document.createElement("div");
    newTag.className = "genre-tag";
    newTag.id = genreTags[i];
    newTag.textContent = genreTags[i];
    tagBox.appendChild(newTag);
  };
};
