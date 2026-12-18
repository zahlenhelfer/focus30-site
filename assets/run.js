// Draws the hero's sample run: days 1-14 done, day 15 is today, trophies on
// the medal days, the same as the app's Progress tab.
(function () {
  var grid = document.querySelector(".grid");
  if (!grid) return;

  var doneThrough = 14;
  var today = 15;
  var trophyDays = [7, 14, 21, 28, 30];

  var check = '<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4L19 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var trophy = '<svg class="mark" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6 3h12v5a6 6 0 0 1-12 0V3z"/><path d="M6 5H3v1a4 4 0 0 0 4 4M18 5h3v1a4 4 0 0 1-4 4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10.5" y="13" width="3" height="4"/><rect x="7" y="17" width="10" height="3.5" rx="1.2"/></svg>';

  var html = "";
  for (var day = 1; day <= 30; day++) {
    var isTrophy = trophyDays.indexOf(day) !== -1;
    var classes = ["cell"];
    if (day <= doneThrough) classes.push("done");
    if (isTrophy) classes.push("trophy");
    if (day === today) classes.push("today");
    html += '<div class="' + classes.join(" ") + '" style="--i:' + (day - 1) + '">' +
      '<span class="num">' + day + "</span>" + (isTrophy ? trophy : check) + "</div>";
  }
  grid.innerHTML = html;
  grid.classList.add("animate");
})();
