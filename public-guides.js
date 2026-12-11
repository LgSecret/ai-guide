(() => {
  const destinations = {
    apicredits: "api-credits.html",
    claudeguard: "claude-network.html",
    claudesubscribe: "claude-subscribe.html",
    geminiblackfriday: "gemini-black-friday.html",
    geministudentunlock: "gemini-student-unlock.html",
    googleaccount: "google-account.html",
    googleprojp: "google-pro-jp.html",
    googleultra: "google-ultra.html",
    groktrial: "grok-trial.html",
    passport: "passport.html",
    residential: "residential-ip.html",
    sheeridstudentguide: "sheerid-student-guide.html",
    claude: "claude-subscribe.html",
    grokbot: "grok-trial.html",
  };
  const guide = new URLSearchParams(location.search).get("guide");
  if (Object.hasOwn(destinations, guide)) {
    location.replace(destinations[guide]);
    return;
  }
  if (guide && guide !== "chatgpt" && guide !== "more") {
    document.getElementById("guide-status").hidden = false;
  }
})();
