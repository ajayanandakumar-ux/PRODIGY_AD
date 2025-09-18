const resultEl = document.getElementById('result');
const openLinkBtn = document.getElementById('openLink');

function onScanSuccess(decodedText) {
  resultEl.textContent = `Scanned result: ${decodedText}`;

  try {
    const url = new URL(decodedText);
    openLinkBtn.style.display = 'inline-block';
    openLinkBtn.onclick = () => window.open(url.href, '_blank');
  } catch {
    openLinkBtn.style.display = 'none';
  }
}

const html5QrCode = new Html5Qrcode("reader");
Html5Qrcode.getCameras().then(devices => {
  if (devices && devices.length) {
    const cameraId = devices[0].id;
    html5QrCode.start(
      cameraId,
      { fps: 10, qrbox: 250 },
      onScanSuccess
    );
  }
}).catch(err => {
  resultEl.textContent = `Error accessing camera: ${err}`;
});
