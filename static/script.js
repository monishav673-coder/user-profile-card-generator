document.getElementById("profileForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const bio = document.getElementById("bio").value;
    const image = document.getElementById("image").value;

    const error = document.getElementById("error");
    const card = document.getElementById("profileCard");

    error.textContent = "";
    card.replaceChildren();

    try {
        const response = await fetch("/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                bio: bio,
                image: image
            })
        });

        const data = await response.json();

        if (!response.ok) {
            error.textContent = data.error;
            return;
        }

        const img = document.createElement("img");
        img.src = data.image;
        img.alt = "Profile picture";

        const heading = document.createElement("h2");
        heading.textContent = data.name;

        const paragraph = document.createElement("p");
        paragraph.textContent = data.bio;

        card.appendChild(img);
        card.appendChild(heading);
        card.appendChild(paragraph);

    } catch (err) {
        error.textContent = "Unable to connect to server.";
    }
});