// Add hover effects and animations
document.querySelectorAll('.slice').forEach(slice => {
    slice.addEventListener('mouseenter', function() {
        this.style.transformOrigin = 'center';
    });
});

// Add starfield animation
function createStars() {
    const svg = document.getElementById('pieChart');
    if (!svg) return;

    for (let i = 0; i < 20; i++) {
        const star = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        star.setAttribute('cx', Math.random() * 400);
        star.setAttribute('cy', Math.random() * 400);
        star.setAttribute('r', Math.random() * 1.5);
        star.setAttribute('fill', 'white');
        star.setAttribute('opacity', Math.random() * 0.8);

        // Insert stars before pie slices
        svg.insertBefore(star, svg.querySelector('a'));
    }
}

// Initialize on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createStars);
} else {
    createStars();
}
