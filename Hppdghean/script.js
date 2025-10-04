document.addEventListener('DOMContentLoaded', function() {
    const heartView = document.getElementById('heart-view');
    const bigHeart = document.getElementById('big-heart');
    const wishContent = document.getElementById('wish-content');
    const messageEl = document.getElementById('message');
    const finalWishEl = document.getElementById('final-wish');
    const confettiCanvas = document.getElementById('confetti');
    const ctx = confettiCanvas.getContext('2d');

    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const message = [
        "Chúc em bé của anh có 1 tuổi mới thật ấm áp hạnh phúc nhiều niềm vui và thành công.",
        "Tuy là anh kh ở cạnh em hôm nay nma anh vẫn luôn trao tình cảm về phía em vô đối.",
        "",
        "Anh cũng kh ngờ là quen đc em, bất ngờ vì em vào tận đây,",
        "bất ngờ vì món quà sinh nhật của em,",
        "bất ngờ hơn là món quà lớn nhất chính là em.",
        "",
        "Anh kh có gì nhiều chỉ có vài lời từ lòng thành này mong là em vuii.",
        "Tháng ngày sau anh kh để em phải thiệt thòi, hứa kh nhiều nma hành động sẽ khác hẹ hẹ.",
        "",
        "Mong là chúng ta sẽ đi đến cái kết mà cả em và cả anh muốn."
    ];

    // Confetti effect
    let confettiParticles = [];
    function startConfetti() {
        confettiParticles = [];
        for (let i = 0; i < 120; i++) {
            confettiParticles.push(new ConfettiParticle());
        }
        renderConfetti();
        setTimeout(() => confettiParticles = [], 3500);
    }
    function renderConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiParticles.forEach(p => {
            p.update();
            p.draw();
        });
        if (confettiParticles.length > 0) requestAnimationFrame(renderConfetti);
    }
    class ConfettiParticle {
        constructor() {
            this.x = Math.random() * confettiCanvas.width;
            this.y = Math.random() * -confettiCanvas.height/2;
            this.size = Math.random() * 10 + 6;
            this.speed = Math.random() * 3 + 2;
            this.gravity = 0.3;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 2 - 1;
            this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        }
        update() {
            this.speed += this.gravity * 0.1;
            this.y += this.speed;
            this.rotation += this.rotationSpeed;
            if (this.y > confettiCanvas.height) {
                this.y = Math.random() * -confettiCanvas.height/2;
                this.x = Math.random() * confettiCanvas.width;
                this.speed = Math.random() * 3 + 2;
            }
        }
        draw() {
            ctx.save();
            ctx.translate(this.x + this.size / 2, this.y + this.size / 2);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    if (bigHeart) {
        bigHeart.addEventListener('click', function() {
            heartView.classList.add('hidden');
            wishContent.classList.remove('hidden');
            startConfetti();
            typeWriter();
        }, { once: true });
    }

    let lineIndex = 0;
    let charIndex = 0;
    const typingSpeed = 60;

    function typeWriter() {
        if (lineIndex < message.length) {
            if (charIndex < message[lineIndex].length) {
                messageEl.innerHTML += message[lineIndex].charAt(charIndex);
                charIndex++;
                setTimeout(typeWriter, typingSpeed);
            } else {
                messageEl.innerHTML += '<br>';
                lineIndex++;
                charIndex = 0;
                setTimeout(typeWriter, typingSpeed * 5);
            }
        } else {
            messageEl.style.borderRight = 'none';
            finalWishEl.classList.remove('hidden');
        }
    }
});