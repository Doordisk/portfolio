const roles = [
    { text: "AWS Cloud Security Specialist", color: "#38bdf8" },
    { text: "Cybersecurity Student", color: "#60a5fa" },
    { text: "Ethical Hacking Enthusiast", color: "#22d3ee" },
    { text: "Penetration Tester", color: "#818cf8" }
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const dynamicTextElement = document.getElementById("dynamic-text");

function typeEffect() {
    if (!dynamicTextElement) return;
    
    const currentRole = roles[roleIndex];
    dynamicTextElement.style.color = currentRole.color;

    if (!isDeleting) {
        dynamicTextElement.textContent = currentRole.text.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.text.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
    } else {
        dynamicTextElement.textContent = currentRole.text.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    const dynamicSpeed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, dynamicSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});

// Softer electronic 'blip' click sound using Web Audio API
;(function(){
    let lastPlay = 0;
    function playBlip(){
        try{
            const ctx = (window.hackAudioCtx ||= new (window.AudioContext || window.webkitAudioContext)());
            const now = ctx.currentTime;

            // main tone (short triangle sweep)
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1400, now);
            osc.frequency.exponentialRampToValueAtTime(700, now + 0.08);
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(0.18, now + 0.004);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

            // subtle high-frequency noise for texture
            const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.06, ctx.sampleRate);
            const data = noiseBuffer.getChannelData(0);
            for (let i=0;i<data.length;i++) data[i] = (Math.random()*2 - 1) * 0.12;
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBuffer;
            const noiseFilt = ctx.createBiquadFilter();
            noiseFilt.type = 'highpass';
            noiseFilt.frequency.setValueAtTime(1200, now);
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.06, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

            osc.connect(g);
            noise.connect(noiseFilt);
            noiseFilt.connect(noiseGain);
            noiseGain.connect(g);
            g.connect(ctx.destination);

            osc.start(now);
            noise.start(now);
            osc.stop(now + 0.12);
            noise.stop(now + 0.06);
        }catch(e){ console.warn('Audio failed', e); }
    }

    document.addEventListener('click', function(e){
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        if (['input','textarea','select','button'].includes(tag)) return;
        if (e.target && e.target.isContentEditable) return;
        const nowMs = Date.now();
        if (nowMs - lastPlay < 160) return; // slightly faster throttle
        lastPlay = nowMs;
        const ctx = window.hackAudioCtx;
        if (ctx && ctx.state === 'suspended') { ctx.resume().then(playBlip); }
        else playBlip();
    }, { passive: true });
})();

// Keyboard keypress 'tap' sound
;(function(){
    let lastKey = 0;
    function playKeyTap(){
        try{
            const ctx = (window.hackAudioCtx ||= new (window.AudioContext || window.webkitAudioContext)());
            const now = ctx.currentTime;

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(1800, now);
            osc.frequency.exponentialRampToValueAtTime(1200, now + 0.03);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.14, now + 0.002);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

            const hp = ctx.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.setValueAtTime(800, now);

            osc.connect(gain);
            gain.connect(hp);
            hp.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.06);
        }catch(e){ console.warn('Key audio failed', e); }
    }

    document.addEventListener('keydown', function(e){
        // ignore typing in form controls by default
        const el = document.activeElement;
        if (el && (el.tagName && ['input','textarea','select','button'].includes(el.tagName.toLowerCase()))) return;
        if (el && el.isContentEditable) return;

        const now = Date.now();
        if (now - lastKey < 80) return; // throttle rapid repeats
        lastKey = now;

        const ctx = window.hackAudioCtx;
        if (ctx && ctx.state === 'suspended') { ctx.resume().then(playKeyTap); }
        else playKeyTap();
    }, false);
})();