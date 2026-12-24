// One download for the visitor's computer: in each piece, the buttons for this OS go first and
// the rest fold under "Other downloads". Without JS (or on an OS we can't tell) every button
// stays in one list. Phones see the phone app first: Jarvis installs on a computer.
(function () {
  var ua = navigator.userAgent || "";
  var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  var os =
    /Android|iPhone|iPad|iPod/i.test(ua + " " + platform) || (/Mac/.test(platform) && navigator.maxTouchPoints > 1) ? "phone"
    : /Win/i.test(platform) ? "windows"
    : /Mac/i.test(platform) ? "mac"
    : /Linux/i.test(platform) && !/CrOS/.test(ua) ? "linux" // Linux can't tell amd64 from arm64: both stay.
    : "";

  if (os === "phone") {
    var phones = document.getElementById("phones");
    var note = document.querySelector(".phone-note");
    if (note) {
      note.hidden = false;
      if (phones) note.parentNode.insertBefore(phones, note.nextSibling);
    }
    return;
  }
  if (!os) return;

  document.querySelectorAll(".downloads").forEach(function (box) {
    var list = box.querySelector(".links");
    var all = Array.prototype.slice.call(list.querySelectorAll("a[data-os]"));
    var mine = all.filter(function (a) { return a.getAttribute("data-os") === os; });
    if (!mine.length) return;

    var top = document.createElement("p");
    top.className = "links mine";
    mine.forEach(function (a) {
      a.textContent = "Download for " + a.textContent;
      top.appendChild(a);
    });
    box.insertBefore(top, list);

    if (all.length > mine.length) {
      var more = document.createElement("details");
      more.className = "others";
      var summary = document.createElement("summary");
      summary.textContent = "Other downloads";
      more.appendChild(summary);
      more.appendChild(list);
      box.appendChild(more);
    } else {
      list.remove();
    }
  });
})();
