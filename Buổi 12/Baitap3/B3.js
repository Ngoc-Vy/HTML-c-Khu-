const images = [
    'hn5.jpg', // Ảnh mặc định
    'hn4.jpg', // Ảnh thứ hai
    'hn6.jpg', // Ảnh thứ ba
    'hn7.jpg', // Ảnh thứ tu
    'hn8.jpg'  // Ảnh thứ nam
    
];

function changeImage(index) {
    document.body.style.background = `url('${images[index]}') no-repeat center center/cover`;
    
    // Remove 'active' class from all dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Add 'active' class to the clicked dot
    dots[index].classList.add('active');
}

// Set the first image as default
changeImage(0);