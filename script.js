const searchBtn = document.getElementById('searchBtn');
const usernameInput = document.getElementById('usernameInput');
const profileDiv = document.getElementById('profile');

searchBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim();
  if(username === "") {
    alert("Please enter a GitHub username");
    return;
  }
  fetchGitHubProfile(username);
});

function fetchGitHubProfile(username) {
  fetch(`https://api.github.com/users/${username}`)
    .then(response => {
      if(response.status === 404) {
        profileDiv.innerHTML = `<p>User not found!</p>`;
        throw new Error("User not found");
      }
      return response.json();
    })
    .then(data => {
      displayProfile(data);
    })
    .catch(err => console.error(err));
}

function displayProfile(user) {
  profileDiv.innerHTML = `
    <img src="${user.avatar_url}" alt="${user.login}">
    <h2>${user.name ? user.name : user.login}</h2>
    <p><strong>Username:</strong> ${user.login}</p>
    <p><strong>Bio:</strong> ${user.bio ? user.bio : "No bio available"}</p>
    <p><strong>Followers:</strong> ${user.followers} | <strong>Following:</strong> ${user.following}</p>
    <p><strong>Public Repos:</strong> ${user.public_repos}</p>
    <p><strong>Location:</strong> ${user.location ? user.location : "Not specified"}</p>
    <p><a href="${user.html_url}" target="_blank">View GitHub Profile</a></p>
  `;
}
