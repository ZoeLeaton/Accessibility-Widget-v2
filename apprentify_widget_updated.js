(function() {
  const fontLinks = [
    'https://fonts.googleapis.com/css2?family=Open+Sans&display=swap',
    'https://fonts.googleapis.com/css2?family=Lexend&display=swap'
  ];

  fontLinks.forEach(link => {
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = link;
    document.head.appendChild(fontLink);
  });

  const toggleButton = document.createElement('button');
  toggleButton.innerText = 'Accessibility';
  toggleButton.style.position = 'fixed';
  toggleButton.style.bottom = '20px';
  toggleButton.style.right = '20px';
  toggleButton.style.zIndex = '9999';
  toggleButton.style.padding = '10px 15px';
  toggleButton.style.borderRadius = '50px';
  toggleButton.style.border = 'none';
  toggleButton.style.backgroundColor = '#FF0077';  // Electric Pink
  toggleButton.style.color = '#fff';
  toggleButton.style.cursor = 'pointer';
  toggleButton.style.fontFamily = 'Public Sans, sans-serif';
  toggleButton.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';

  const widget = document.createElement('div');
  widget.id = 'accessibility-widget';
  widget.style.position = 'fixed';
  widget.style.top = '80px';
  widget.style.right = '20px';
  widget.style.zIndex = '9998';
  widget.style.background = '#AAFFE5';  // Magic Mint
  widget.style.border = '2px solid #1B0B41';  // Deep Violet border
  widget.style.padding = '15px';
  widget.style.borderRadius = '12px';
  widget.style.boxShadow = '0 0 12px rgba(27,11,65,0.3)';  // Deep Violet shadow
  widget.style.fontFamily = 'Public Sans, sans-serif';
  widget.style.width = '280px';
  widget.style.display = 'none';

  const buttonStyle = 'width:100%; margin-top:5px; padding:8px; border:none; border-radius:6px; background-color:#FF0077; color:#fff; cursor:pointer; box-shadow:0 2px 4px rgba(255,0,119,0.3); font-family:Public Sans, sans-serif;';  // Electric Pink buttons with Electric Pink shadow
  const buttonHover = 'this.style.boxShadow="0 4px 8px rgba(255,0,119,0.4)"; this.style.backgroundColor="#AC00DD"';  // Fresh Magenta on hover
  const buttonOut = 'this.style.boxShadow="0 2px 4px rgba(255,0,119,0.3)"; this.style.backgroundColor="#FF0077"';  // Back to Electric Pink

  widget.innerHTML = `
    <h3 style='margin-top:0; color:#1B0B41;'>Accessibility Tools</h3>
    <div style='margin-bottom:10px;'>
      <strong style='color:#1B0B41;'>Font Settings</strong><br>
      <select onchange="changeFont(this.value)" style='width:100%; margin-top:5px; border:1px solid #1B0B41; border-radius:4px; padding:4px;'>
        <option value="">Select Font</option>
        <option value="OpenDyslexic">OpenDyslexic</option>
        <option value="Lexend">Lexend</option>
        <option value="Open Sans">Open Sans</option>
        <option value="Courier">Courier</option>
        <option value="Comic Sans MS">Comic Sans</option>
        <option value="Dyslexie">Dyslexie</option>
      </select>
    </div>
    <hr style='border-color:#1B0B41;'>
    <div style='margin-bottom:10px;'>
      <strong style='color:#1B0B41;'>Overlay Options</strong><br>
      <select onchange="setOverlayColor(this.value)" style='width:100%; margin-top:5px; border:1px solid #1B0B41; border-radius:4px; padding:4px;'>
        <option value="">Overlay Color</option>
        <option value="rgba(255,255,204,0.5)">Pale Yellow</option>
        <option value="rgba(204,229,255,0.5)">Light Blue</option>
        <option value="rgba(204,255,204,0.5)">Soft Green</option>
        <option value="rgba(255,229,204,0.5)">Peach</option>
        <option value="none">None</option>
      </select>
    </div>
    <hr style='border-color:#1B0B41;'>
    <div style='margin-bottom:10px;'>
      <strong style='color:#1B0B41;'>Accessibility Tools</strong><br>
      <button style='${buttonStyle}' onmouseover="${buttonHover}" onmouseout="${buttonOut}" onclick="toggleTextSpacing()">Text Spacing</button>
      <button style='${buttonStyle}' onmouseover="${buttonHover}" onmouseout="${buttonOut}" onclick="toggleScreenMask()">Screen Mask</button>
    </div>
    <hr style='border-color:#1B0B41;'>
    <div style='margin-bottom:10px;'>
      <strong style='color:#1B0B41;'>Speech Controls</strong><br>
      <select onchange="setSpeechSpeed(this.value)" style='width:100%; margin-top:5px; margin-bottom:5px; border:1px solid #1B0B41; border-radius:4px; padding:4px;'>
        <option value="1">Normal Speed</option>
        <option value="0.5">Slow (0.5x)</option>
        <option value="0.75">Slower (0.75x)</option>
        <option value="1.25">Faster (1.25x)</option>
        <option value="1.5">Fast (1.5x)</option>
        <option value="2">Very Fast (2x)</option>
      </select>
      <button style='${buttonStyle}' onmouseover="${buttonHover}" onmouseout="${buttonOut}" onclick="startSpeech()">Text to Speech</button>
      <button style='${buttonStyle}' onmouseover="${buttonHover}" onmouseout="${buttonOut}" onclick="stopSpeech()">Stop Speech</button>
    </div>
    <hr style='border-color:#1B0B41;'>
    <div>
      <button style='${buttonStyle}' onmouseover="${buttonHover}" onmouseout="${buttonOut}" onclick="resetAll()">Reset All</button>
    </div>
  `;

  toggleButton.onclick = function() {
    widget.style.display = widget.style.display === 'none' ? 'block' : 'none';
  };

  document.body.appendChild(toggleButton);
  document.body.appendChild(widget);

  let maskOverlay = null;
  let overlay = null;
  let speechSynthesisUtterance;
  let speechSpeed = 1; // Default speed

  window.toggleTextSpacing = function() {
    document.querySelectorAll('*').forEach(el => {
      el.style.letterSpacing = el.style.letterSpacing === '2px' ? 'normal' : '2px';
    });
  };

  window.changeFont = function(font) {
    document.querySelectorAll('*').forEach(el => {
      el.style.fontFamily = font;
    });
  };

  window.setOverlayColor = function(color) {
    if (overlay) overlay.remove();
    if (color !== 'none') {
      overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.top = '0';
      overlay.style.left = '0';
      overlay.style.width = '100%';
      overlay.style.height = '100%';
      overlay.style.backgroundColor = color;
      overlay.style.zIndex = '9997';
      overlay.style.pointerEvents = 'none';
      document.body.appendChild(overlay);
    }
  };

  window.toggleScreenMask = function() {
    if (!maskOverlay) {
      maskOverlay = document.createElement('div');
      maskOverlay.style.position = 'fixed';
      maskOverlay.style.top = '0';
      maskOverlay.style.left = '0';
      maskOverlay.style.width = '100%';
      maskOverlay.style.height = '100%';
      maskOverlay.style.backgroundColor = 'rgba(27,11,65,0.5)';  // Deep Violet mask
      maskOverlay.style.zIndex = '9996';
      document.body.appendChild(maskOverlay);
    } else {
      maskOverlay.remove();
      maskOverlay = null;
    }
  };

  window.setSpeechSpeed = function(speed) {
    speechSpeed = parseFloat(speed);
  };

  window.startSpeech = function() {
    let content = document.querySelector('.main-content, #main-content, .course-content, #course-content, main, .content-area');
    if (!content) {
      const candidates = Array.from(document.querySelectorAll('div')).filter(el => el.offsetHeight > 300 && el.offsetWidth > 300);
      content = candidates.length ? candidates[0] : null;
    }
    const text = content ? content.innerText : 'No content found';
    speechSynthesisUtterance = new SpeechSynthesisUtterance(text);
    speechSynthesisUtterance.rate = speechSpeed; // Set the speed
    window.speechSynthesis.speak(speechSynthesisUtterance);
  };

  window.stopSpeech = function() {
    window.speechSynthesis.cancel();
  };

  window.resetAll = function() {
    document.querySelectorAll('*').forEach(el => {
      el.style.letterSpacing = '';
      el.style.fontFamily = '';
    });
    if (maskOverlay) maskOverlay.remove();
    if (overlay) overlay.remove();
    stopSpeech();
  };
})();