function getGreeting() {
  const hour = new Date().getHours();

  if (hour >= 5  && hour < 12) return "Goodmorning!";
  if (hour >= 12 && hour < 18) return "Goodafternoon!";
  if (hour >= 18 && hour < 22) return "Goodevening!";
  return "Goodnight!";
}

document.getElementById("greeting").textContent = getGreeting();