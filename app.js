(function () {
  var modes = {
    dm: ['UFE Digital Marketing Studio', 'Run Digital Marketing labs, campaign briefs, SEO and performance analytics, and team deliverables integrated with academic schedules.'],
    portal: ['Learning & Course Portal', 'Weekly schedules, lecture resources, assignments, and course files aligned with each program syllabus.'],
    control: ['Control & Grading Engine', 'Exam sessions, paper custody logs, committee sign-offs, coefficients and hours rules, control sheets, and a full audit trail.'],
    more: ['More SaaS Products', 'An open suite architecture ready for new tools: internships, capstone showcases, alumni hubs, or partner portals.']
  };
  var detail = document.getElementById('modeDetail');
  var buttons = document.querySelectorAll('.mode-btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var m = modes[btn.dataset.mode];
      if (!m) return;
      buttons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      detail.innerHTML = '<h4></h4><p></p>';
      detail.querySelector('h4').textContent = m[0];
      detail.querySelector('p').textContent = m[1];
    });
  });

  var playBtn = document.getElementById('playDemoBtn');
  var video = document.getElementById('promoVideo');
  var title = document.getElementById('reelTitle');
  var desc = document.getElementById('reelDesc');
  if (playBtn && video) {
    playBtn.addEventListener('click', function () {
      var src = video.querySelector('source');
      if (!src || !src.getAttribute('src')) {
        desc.textContent = 'No video connected yet. Add an MP4 path to the <source> tag in index.html to play it here.';
        return;
      }
      playBtn.style.display = 'none';
      title.style.display = 'none';
      desc.style.display = 'none';
      video.style.display = 'block';
      video.load();
      video.play().catch(function () {});
    });
  }
})();
