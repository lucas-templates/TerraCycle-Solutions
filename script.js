// Recycling Process Animation
function initRecyclingProcess() {
    const container = document.getElementById('recyclingProcess');
    
    // Create process steps
    const steps = [
        { icon: '📦', label: 'Collect' },
        { icon: '♻️', label: 'Process' },
        { icon: '✨', label: 'Transform' }
    ];
    
    steps.forEach((step, index) => {
        const stepElement = document.createElement('div');
        stepElement.className = 'process-step';
        stepElement.innerHTML = `<div style="text-align: center;"><div style="font-size: 2.5rem;">${step.icon}</div><div style="font-size: 0.9rem; margin-top: 5px;">${step.label}</div></div>`;
        container.appendChild(stepElement);
    });
    
    // Create connecting arrows
    createArrows(container);
}

function createArrows(container) {
    // Arrow from step 1 (Collect) to step 2 (Process)
    const arrow1 = document.createElement('div');
    arrow1.className = 'process-arrow';
    arrow1.style.top = '30%';
    arrow1.style.left = '30%';
    arrow1.style.width = '80px';
    arrow1.style.transform = 'rotate(35deg)';
    arrow1.style.animationDelay = '0s';
    container.appendChild(arrow1);
    
    // Arrow from step 2 (Process) to step 3 (Transform)
    const arrow2 = document.createElement('div');
    arrow2.className = 'process-arrow';
    arrow2.style.bottom = '30%';
    arrow2.style.right = '30%';
    arrow2.style.width = '80px';
    arrow2.style.transform = 'rotate(-35deg)';
    arrow2.style.animationDelay = '0.7s';
    container.appendChild(arrow2);
    
    // Circular arrow back to start (completing the loop)
    const arrow3 = document.createElement('div');
    arrow3.className = 'process-arrow';
    arrow3.style.bottom = '15%';
    arrow3.style.left = '25%';
    arrow3.style.width = '60px';
    arrow3.style.transform = 'rotate(90deg)';
    arrow3.style.animationDelay = '1.4s';
    container.appendChild(arrow3);
}

// Impact Calculator
function calculateImpact() {
    const plasticAmount = parseFloat(document.getElementById('plasticAmount').value) || 0;
    const timeframe = document.getElementById('timeframe').value;
    
    if (plasticAmount <= 0) {
        alert('Please enter a valid amount of plastic waste.');
        return;
    }
    
    // Calculate based on timeframe
    const multiplier = timeframe === 'year' ? 1 : 12;
    const annualAmount = plasticAmount * multiplier;
    
    // Impact calculations (approximate values)
    const co2Saved = (annualAmount * 2.5).toFixed(2); // kg CO2 saved per kg plastic recycled
    const waterSaved = (annualAmount * 50).toFixed(2); // liters saved
    const energySaved = (annualAmount * 5.5).toFixed(2); // kWh saved
    const oilSaved = (annualAmount * 0.8).toFixed(2); // liters of oil saved
    
    // Display results
    const resultsDiv = document.getElementById('impactResults');
    resultsDiv.innerHTML = `
        <h3 class="text-center mb-4" style="color: #00A676;">Your Environmental Impact</h3>
        <div class="impact-item">
            <h4>CO₂ Emissions Prevented</h4>
            <p>${co2Saved} kg of CO₂ equivalent</p>
        </div>
        <div class="impact-item">
            <h4>Water Saved</h4>
            <p>${waterSaved} liters</p>
        </div>
        <div class="impact-item">
            <h4>Energy Saved</h4>
            <p>${energySaved} kWh</p>
        </div>
        <div class="impact-item">
            <h4>Oil Saved</h4>
            <p>${oilSaved} liters</p>
        </div>
        <div class="text-center mt-4">
            <p style="font-size: 1.2rem; color: #00A676; font-weight: 600;">
                ${annualAmount.toLocaleString()} kg of plastic recycled ${timeframe === 'year' ? 'annually' : 'monthly'}!
            </p>
        </div>
    `;
    resultsDiv.style.display = 'block';
    
    // Animate results appearance
    resultsDiv.style.opacity = '0';
    resultsDiv.style.transform = 'translateY(20px)';
    setTimeout(() => {
        resultsDiv.style.transition = 'all 0.5s ease';
        resultsDiv.style.opacity = '1';
        resultsDiv.style.transform = 'translateY(0)';
    }, 10);
}

// Animated Statistics Counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => {
        observer.observe(stat);
    });
}

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = end.toLocaleString();
        }
    };
    window.requestAnimationFrame(step);
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Initialize recycling process animation
    initRecyclingProcess();
    
    // Initialize stats animation
    animateStats();
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add enter key support for calculator
    document.getElementById('plasticAmount').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateImpact();
        }
    });
    
    // Navbar background on scroll
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.backgroundColor = 'rgba(0, 119, 182, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#0077B6';
            header.style.backdropFilter = 'none';
        }
        
        lastScroll = currentScroll;
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 500);
    }
});

