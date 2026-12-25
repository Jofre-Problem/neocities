const images = document.querySelectorAll('.item-image');

images.forEach(img => {
    img.addEventListener('click', () => {
        const modal = document.createElement('div');
        modal.className = 'image-modal hidden';
        modal.style.position = 'fixed';
        modal.style.top = '50%';
        modal.style.left = '50%';
        modal.style.transform = 'translate(-50%, -50%)';
        modal.style.zIndex = '9999';
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        modal.style.padding = '20px';
        modal.style.borderRadius = '5px';
        modal.style.display = 'flex';
        modal.style.flexDirection = 'column';
        modal.style.alignItems = 'center';

        const modalImg = document.createElement('img');
        modalImg.src = img.src;
        modalImg.alt = img.alt;
        modalImg.style.maxWidth = '80vw';
        modalImg.style.maxHeight = '70vh';
        modalImg.style.objectFit = 'contain';

        const closeBtn = document.createElement('button');
        closeBtn.className = 'close-button';
        closeBtn.textContent = 'Close';
        closeBtn.onclick = () => modal.remove();
        closeBtn.style.marginTop = '15px';
        closeBtn.style.padding = '8px 16px';
        closeBtn.style.fontSize = '16px';
        closeBtn.style.cursor = 'pointer';

        modal.appendChild(modalImg);
        modal.appendChild(closeBtn);
        document.body.appendChild(modal);

        requestAnimationFrame(() => {
            modal.classList.remove('hidden');
        });
    });
});
