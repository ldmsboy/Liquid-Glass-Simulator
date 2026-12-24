const demoArea = document.getElementById('demo-area');
const glassElement = document.getElementById('glass-element');
const blurRange = document.getElementById('blurRange');
const opacityRange = document.getElementById('opacityRange');
const cardColorInput = document.getElementById('cardColor');
const bgColor1Input = document.getElementById('bgColor1');
const bgColor2Input = document.getElementById('bgColor2');
const morphingToggle = document.getElementById('morphingToggle');
const blurValueSpan = document.getElementById('blurValue');
const opacityValueSpan = document.getElementById('opacityValue');

// Elementos nuevos para generar CSS
const generateCssBtn = document.getElementById('generateCssBtn');
const generateCounter = document.getElementById('generateCounter');
const cssOutputContainer = document.getElementById('cssOutputContainer');
const cssOutput = document.getElementById('cssOutput');
const copyCssBtn = document.getElementById('copyCssBtn');

let cssGenerationCount = 0;

function hexToRgb(hex) {
    const bigint = parseInt(hex.slice(1), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return { r, g, b };
}

// Actualizar visualmente y actualizar el código CSS si el panel está abierto
function updateGlassEffect() {
    const blur = blurRange.value;
    const opacity = opacityRange.value;
    const cardColorHex = cardColorInput.value;
    const { r, g, b } = hexToRgb(cardColorHex);
    
    const blurStyle = `blur(${blur}px)`;
    glassElement.style.backdropFilter = blurStyle;
    glassElement.style.webkitBackdropFilter = blurStyle;
    blurValueSpan.textContent = `${blur}px`;

    const opacityRgba = `rgba(${r}, ${g}, ${b}, ${opacity / 100})`;
    glassElement.style.backgroundColor = opacityRgba;
    
    const borderOpacity = Math.min(1.0, (opacity / 100) + 0.2);
    glassElement.style.borderColor = `rgba(255, 255, 255, ${borderOpacity})`;
    
    opacityValueSpan.textContent = `${opacity}%`;
    
    if (!cssOutputContainer.classList.contains('hidden')) {
        updateCSSCodeText(blur, r, g, b, opacity, borderOpacity);
    }
}

function updateBackgroundGradient() {
    const color1 = bgColor1Input.value;
    const color2 = bgColor2Input.value;
    demoArea.style.background = `linear-gradient(135deg, ${color1}, #a0d4b9, #2b7a78, ${color2})`;
    demoArea.style.backgroundSize = '400% 400%';
}

function updateMorphingAnimation() {
    if (morphingToggle.checked) {
        glassElement.classList.add('morphing-active');
    } else {
        glassElement.classList.remove('morphing-active');
    }
}

// Renderiza el texto del CSS en la etiqueta <code>
function updateCSSCodeText(blur, r, g, b, opacity, borderOpacity) {
    const opacityRgba = `rgba(${r}, ${g}, ${b}, ${opacity / 100})`;
    const borderColor = `rgba(255, 255, 255, ${borderOpacity})`;
    
    const cssCode = 
`.glass-panel {
    background: ${opacityRgba};
    backdrop-filter: blur(${blur}px);
    -webkit-backdrop-filter: blur(${blur}px);
    border: 2px solid ${borderColor};
}`;
    cssOutput.textContent = cssCode;
}

// Acción completa de generar el CSS con contador
function generateCSSCode() {
    const blur = blurRange.value;
    const opacity = opacityRange.value;
    const cardColorHex = cardColorInput.value;
    const { r, g, b } = hexToRgb(cardColorHex);
    const borderOpacity = Math.min(1.0, (opacity / 100) + 0.2);
    
    updateCSSCodeText(blur, r, g, b, opacity, borderOpacity);
    
    // Mostrar panel contenedor
    cssOutputContainer.classList.remove('hidden');
    
    // Incrementar y mostrar contador
    cssGenerationCount++;
    generateCounter.textContent = cssGenerationCount;
    
    // Animar botón
    generateCssBtn.classList.replace('bg-indigo-600/90', 'bg-green-600/90');
    setTimeout(() => {
        generateCssBtn.classList.replace('bg-green-600/90', 'bg-indigo-600/90');
    }, 300);
    
    // Animar el globo del contador
    generateCounter.classList.add('scale-125');
    setTimeout(() => {
        generateCounter.classList.remove('scale-125');
    }, 200);
}

// Listeners principales
blurRange.addEventListener('input', updateGlassEffect);
opacityRange.addEventListener('input', updateGlassEffect);
cardColorInput.addEventListener('input', updateGlassEffect);
bgColor1Input.addEventListener('input', updateBackgroundGradient);
bgColor2Input.addEventListener('input', updateBackgroundGradient);
morphingToggle.addEventListener('change', updateMorphingAnimation);

generateCssBtn.addEventListener('click', generateCSSCode);

copyCssBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(cssOutput.textContent).then(() => {
        const originalHtml = copyCssBtn.innerHTML;
        copyCssBtn.innerHTML = `<svg class="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>`;
        setTimeout(() => {
            copyCssBtn.innerHTML = originalHtml;
        }, 2000);
    });
});

// Inicio
updateGlassEffect();
updateBackgroundGradient();
updateMorphingAnimation();
