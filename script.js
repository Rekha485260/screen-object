function showScreenInfo() {
    let info = `
      Screen Width: ${screen.width}px <br>
      Screen Height: ${screen.height}px <br>
      Available Width: ${screen.availWidth}px <br>
      Available Height: ${screen.availHeight}px <br>
      Color Depth: ${screen.colorDepth} bits <br>
      Pixel Depth: ${screen.pixelDepth} bits
    `;
    document.getElementById("output").innerHTML = info;
  }