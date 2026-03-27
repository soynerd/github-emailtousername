async function findUsername() {
  const email = document.getElementById("email").value;
  const result = document.getElementById("result");

  result.innerText = "Searching...";

  try {
    const res = await fetch("/api/find-username", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (data.username) {
      result.innerText = "Username: " + data.username;
    } else {
      result.innerText = data.error || "Not found";
    }
  } catch {
    result.innerText = "Error occurred";
  }
}
