# Video tutorials

<div id="watch">
<nav class="choices" aria-label="Choose a video">
<a href="#gui" id="gui">Graphical interface</a>
<a href="#tutorial" id="tutorial">Command-line tutorial</a>
<a href="#config" id="config">Config files and commands</a>
</nav>
<div class="screen">
<video id="film" controls playsinline preload="metadata" aria-label="BridgePRS-2 video tutorial"></video>
</div>
<div class="voice-settings" id="settings" hidden>
<label><input type="checkbox" id="narrate" checked> Narration</label>
<label>Voice <select id="voices"></select></label>
<label>Speed <select id="pace"><option value="0.73">Slower</option><option value="0.85" selected>Slow</option><option value="1">Normal</option></select></label>
<button type="button" id="preview-voice">Test voice</button>
</div>
<p class="video-note" id="voice-note" role="status"></p>
<p class="video-note" id="source-note"></p>
<p class="video-note">Narration uses your browser’s voices. The downloaded video includes captions only.</p>
<p><a id="reading" href="gui.html">Follow the written guide</a> · <a id="download" download>Download captioned video</a></p>
<noscript>Watch the captioned <a href="assets/tour-gui.webm">GUI video</a>, <a href="assets/tour-tutorial.webm">command-line tutorial</a> or <a href="assets/tour-config.webm">configuration guide</a>. Enable JavaScript for browser narration.</noscript>
</div>

## Jump to a step

<ol class="chapters" id="chapters"></ol>
<script src="assets/tours.js" defer></script>
<script src="assets/watch.js" defer></script>
